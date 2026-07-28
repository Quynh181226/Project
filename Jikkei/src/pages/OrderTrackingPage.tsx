import { CheckCircle, Clock, CookingPot, MagnifyingGlass, Package, ForkKnife, XCircle } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { formatPrice, type Order, type OrderStatus } from '../data/publicContent'
import { getOrderByCode, trackOrder } from '../lib/api'

const statusSteps: Array<{ key: OrderStatus; label: string; icon: any }> = [
  { key: 'PENDING', label: 'Chờ xác nhận', icon: Clock },
  { key: 'CONFIRMED', label: 'Đã xác nhận', icon: CheckCircle },
  { key: 'PREPARING', label: 'Đang chuẩn bị', icon: CookingPot },
  { key: 'READY', label: 'Sẵn sàng lấy', icon: ForkKnife },
  { key: 'COMPLETED', label: 'Hoàn tất', icon: Package },
]

function getStepIndex(status: OrderStatus) {
  switch (status) {
    case 'PENDING':
      return 0
    case 'CONFIRMED':
      return 1
    case 'PREPARING':
      return 2
    case 'READY':
      return 3
    case 'COMPLETED':
      return 4
    case 'CANCELLED':
      return -1
    default:
      return 0
  }
}

export function OrderTrackingPage() {
  const [searchParams] = useSearchParams()
  const initialCode = searchParams.get('code') || ''

  const [keyword, setKeyword] = useState(initialCode)
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSearch(searchKeyword: string) {
    const k = searchKeyword.trim()
    if (!k) return

    setIsLoading(true)
    setErrorMsg('')
    setOrders([])

    if (k.toUpperCase().startsWith('FC') || k.includes('-')) {
      const res = await getOrderByCode(k)
      if (res.ok && res.data) {
        setOrders([res.data])
      } else {
        setErrorMsg(res.message || 'Không tìm thấy đơn hàng.')
      }
    } else {
      const res = await trackOrder(k)
      if (res.ok && res.data && res.data.length > 0) {
        setOrders(res.data)
      } else {
        setErrorMsg(res.message || 'Không tìm thấy đơn hàng nào khớp với tìm kiếm.')
      }
    }

    setIsLoading(false)
  }

  useEffect(() => {
    if (initialCode) {
      handleSearch(initialCode)
    }
  }, [initialCode])

  return (
    <>
      <PageHeader
        eyebrow="Tra cứu đơn hàng"
        title="Theo dõi tiến độ chế biến và trạng thái món ăn."
        description="Nhập Mã đơn hàng (VD: FC2607-1001) hoặc Số điện thoại người đặt để tra cứu nhanh."
      />

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* SEARCH BOX */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSearch(keyword)
          }}
          className="flex gap-2 rounded-xl border border-line bg-surface p-2 shadow-sm"
        >
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Nhập mã đơn hàng (FC2607-1001) hoặc số điện thoại..."
            className="flex-1 px-4 py-2.5 text-sm outline-none text-ink bg-transparent"
          />
          <button
            type="submit"
            disabled={isLoading || !keyword.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-orange-700 disabled:opacity-60"
          >
            <MagnifyingGlass size={18} weight="bold" /> Tra Cứu
          </button>
        </form>

        {isLoading && (
          <div className="mt-8 text-center py-8 text-muted font-semibold">
            Đang tra cứu dữ liệu đơn hàng...
          </div>
        )}

        {errorMsg && (
          <div className="mt-8 rounded-xl border border-rose-200 bg-rose-50 p-4 text-center text-sm font-medium text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* RESULTS */}
        {!isLoading && orders.length > 0 && (
          <div className="mt-8 space-y-8">
            {orders.map((order) => {
              const currentStep = getStepIndex(order.status)
              const isCancelled = order.status === 'CANCELLED'

              return (
                <div key={order.id} className="rounded-xl border border-line bg-surface p-6 shadow-sm">
                  {/* HEADER */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-line pb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted">Mã Đơn Hàng</span>
                      <h2 className="text-2xl font-black text-orange-600">{order.orderCode}</h2>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-xs text-muted block">
                        Ngày đặt: {new Date(order.createdAt).toLocaleString('vi-VN')}
                      </span>
                      <span className="text-lg font-black text-ink">{formatPrice(order.totalAmount)}</span>
                    </div>
                  </div>

                  {/* TIMELINE */}
                  {isCancelled ? (
                    <div className="my-6 rounded-lg bg-rose-50 border border-rose-200 p-4 flex items-center gap-3 text-rose-700 text-sm font-bold">
                      <XCircle size={24} weight="duotone" className="shrink-0" />
                      <div>
                        <p>Đơn hàng đã bị hủy.</p>
                        {order.cancelReason && <p className="text-xs font-normal mt-0.5">Lý do: {order.cancelReason}</p>}
                      </div>
                    </div>
                  ) : (
                    <div className="my-8">
                      <div className="grid grid-cols-5 gap-2 text-center">
                        {statusSteps.map((step, idx) => {
                          const Icon = step.icon
                          const isActive = idx <= currentStep
                          const isCurrent = idx === currentStep

                          return (
                            <div key={step.key} className="flex flex-col items-center">
                              <div
                                className={`size-10 rounded-full flex items-center justify-center transition ${
                                  isCurrent
                                    ? 'bg-orange-600 text-white ring-4 ring-orange-100 font-bold'
                                    : isActive
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-paper text-muted border border-line'
                                }`}
                              >
                                <Icon size={20} weight={isCurrent ? 'bold' : 'regular'} />
                              </div>
                              <span
                                className={`mt-2 text-xs font-bold ${
                                  isCurrent ? 'text-orange-600 font-black' : isActive ? 'text-ink' : 'text-muted'
                                }`}
                              >
                                {step.label}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* CUSTOMER & ITEMS DETAILS */}
                  <div className="grid gap-4 sm:grid-cols-2 bg-paper p-4 rounded-lg text-sm border border-line">
                    <div>
                      <p><strong>Khách hàng:</strong> {order.customerName}</p>
                      <p><strong>Số điện thoại:</strong> {order.customerPhone}</p>
                      <p><strong>Hình thức:</strong> {order.orderType === 'dine_in' ? 'Ăn tại chỗ' : 'Mang về'}</p>
                    </div>
                    <div>
                      <p>
                        <strong>Thanh toán:</strong>{' '}
                        {order.paymentStatus === 'PAID' ? (
                          <span className="text-emerald-600 font-bold">Đã thanh toán</span>
                        ) : (
                          <span className="text-amber-600 font-bold">Chưa thanh toán ({order.paymentMethod === 'cod' ? 'COD' : 'Demo'})</span>
                        )}
                      </p>
                      {order.customerNote && <p><strong>Ghi chú:</strong> {order.customerNote}</p>}
                    </div>
                  </div>

                  {/* ITEMS LIST */}
                  <div className="mt-4 border-t border-line pt-4">
                    <h3 className="text-sm font-bold text-ink mb-2">Chi tiết món ăn đặt:</h3>
                    <div className="divide-y divide-line">
                      {order.items?.map((item) => (
                        <div key={item.id} className="py-2 flex items-center justify-between text-sm">
                          <div>
                            <span className="font-bold text-ink">{item.itemName}</span>
                            {item.foodStallName && (
                              <span className="ml-2 text-xs text-orange-600 font-medium">({item.foodStallName})</span>
                            )}
                            {item.itemNote && <p className="text-xs text-muted">Ghi chú: {item.itemNote}</p>}
                          </div>
                          <div className="text-right">
                            <span className="text-muted">x{item.quantity}</span>
                            <span className="ml-4 font-bold text-ink">{formatPrice(item.subtotal)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
