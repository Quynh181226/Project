import { ArrowRight, CheckCircle, Minus, Plus, ShoppingBag, Trash } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import { PageHeader } from '../components/PageHeader'
import { formatPrice, type Order } from '../data/publicContent'
import { createOrder } from '../lib/api'
import { useCartStore } from '../store/cartStore'

export function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateNote = useCartStore((state) => state.updateNote)
  const clearCart = useCartStore((state) => state.clearCart)
  const totalAmount = useCartStore((state) => state.getTotalAmount())

  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (items.length === 0) {
      setStatus('error')
      setErrorMessage('Giỏ hàng của bạn đang trống. Vui lòng chọn món trước.')
      return
    }

    setStatus('saving')
    setErrorMessage('')

    const formData = new FormData(event.currentTarget)
    const customerName = (formData.get('customerName') as string)?.trim()
    const customerPhone = (formData.get('customerPhone') as string)?.trim()
    const orderType = (formData.get('orderType') as 'dine_in' | 'takeaway') || 'dine_in'
    const paymentMethod = (formData.get('paymentMethod') as 'cod' | 'demo_paid') || 'cod'
    const customerNote = (formData.get('customerNote') as string)?.trim()

    const orderPayload = {
      customerName,
      customerPhone,
      orderType,
      paymentMethod,
      customerNote,
      items: items.map((i) => ({
        itemType: i.itemType,
        itemId: i.id,
        quantity: i.quantity,
        itemNote: i.note,
        foodStallId: i.foodStallId,
      })),
    }

    const result = await createOrder(orderPayload)

    if (result.ok && result.data) {
      setStatus('success')
      setCreatedOrder(result.data.order)
      clearCart()
    } else {
      setStatus('error')
      setErrorMessage(result.message || 'Không thể tạo đơn hàng. Vui lòng kiểm tra lại.')
    }
  }

  if (createdOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle size={40} weight="fill" />
        </div>
        <h1 className="mt-4 text-3xl font-black text-ink">Đặt Món Thành Công!</h1>
        <p className="mt-2 text-muted">Cảm ơn bạn đã trải nghiệm ẩm thực tại FoodCourt.</p>

        <div className="mt-8 rounded-xl border border-line bg-surface p-6 text-left shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-line pb-4 gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Mã Đơn Hàng</p>
              <p className="text-2xl font-black text-orange-600">{createdOrder.orderCode}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Tổng Tiền</p>
              <p className="text-xl font-black text-ink">{formatPrice(createdOrder.totalAmount)}</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 text-sm">
            <p><strong>Khách hàng:</strong> {createdOrder.customerName} - {createdOrder.customerPhone}</p>
            <p><strong>Hình thức nhận:</strong> {createdOrder.orderType === 'dine_in' ? 'Ăn tại chỗ (Dine-in)' : 'Mang về (Takeaway)'}</p>
            <p><strong>Thanh toán:</strong> {createdOrder.paymentMethod === 'cod' ? 'Thanh toán tại quầy / COD' : 'Thanh toán Demo'}</p>
            <p><strong>Trạng thái:</strong> <span className="inline-flex rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800">Chờ xác nhận</span></p>
          </div>

          <div className="mt-6 rounded-lg bg-paper p-4 text-xs text-muted leading-relaxed">
            💡 Lưu lại <strong>Mã Đơn Hàng: {createdOrder.orderCode}</strong> hoặc Số điện thoại để theo dõi tiến độ chuẩn bị món ăn trên màn hình tra cứu.
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={`/tra-cuu-don?code=${createdOrder.orderCode}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700"
          >
            Theo Dõi Đơn Hàng <ArrowRight size={18} weight="bold" />
          </Link>
          <Link
            to="/gian-hang"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-line px-6 py-3 text-sm font-bold text-ink hover:bg-paper"
          >
            Tiếp Tục Chọn Món
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Giỏ hàng & Đặt món"
        title="Xác nhận đơn hàng và chọn phương thức nhận món."
        description="Đặt món trực tiếp tại quầy hoặc mang về. Không cần tài khoản đăng nhập."
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-line bg-surface p-8 text-center shadow-sm">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <ShoppingBag size={28} weight="duotone" />
            </div>
            <h2 className="mt-4 text-xl font-black text-ink">Giỏ hàng của bạn đang trống</h2>
            <p className="mt-2 text-sm text-muted">Hãy chọn món ăn từ các gian hàng ẩm thực hấp dẫn tại FoodCourt.</p>
            <Link
              to="/gian-hang"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-700"
            >
              Khám Phá Gian Hàng <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
            {/* CART ITEMS LIST */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2 className="text-xl font-black text-ink">Danh sách món ăn ({items.length})</h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1"
                >
                  <Trash size={14} /> Xóa tất cả
                </button>
              </div>

              <div className="grid gap-4">
                {items.map((item) => (
                  <div
                    key={`${item.itemType}-${item.id}`}
                    className="flex flex-col sm:flex-row gap-4 rounded-xl border border-line bg-surface p-4 shadow-sm"
                  >
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-20 w-full sm:w-20 rounded-lg object-cover border border-line shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                            {item.foodStallName || (item.itemType === 'menu_set' ? 'Combo Set' : 'Món ăn')}
                          </span>
                          <h3 className="text-base font-black text-ink truncate">{item.name}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id, item.itemType)}
                          className="text-muted hover:text-rose-600 p-1"
                          title="Xóa món"
                        >
                          <Trash size={16} />
                        </button>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-black text-orange-600">
                          {formatPrice(item.price)}
                        </span>

                        <div className="flex items-center gap-2 rounded-lg border border-line bg-paper px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.itemType, item.quantity - 1)}
                            className="size-6 grid place-items-center text-ink hover:bg-white rounded"
                          >
                            <Minus size={14} weight="bold" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.itemType, item.quantity + 1)}
                            className="size-6 grid place-items-center text-ink hover:bg-white rounded"
                          >
                            <Plus size={14} weight="bold" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        placeholder="Ghi chú món (ít cay, không hành...)"
                        value={item.note || ''}
                        onChange={(e) => updateNote(item.id, item.itemType, e.target.value)}
                        className="mt-2 w-full rounded-md border border-line bg-paper px-3 py-1 text-xs text-ink placeholder:text-muted outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CHECKOUT FORM */}
            <form onSubmit={handleSubmit} className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm">
              <h2 className="text-xl font-black text-ink border-b border-line pb-3">Thông Tin Đặt Món</h2>

              <div className="mt-4 space-y-4">
                <FormField
                  label="Họ và tên người nhận *"
                  name="customerName"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                />
                <FormField
                  label="Số điện thoại *"
                  name="customerPhone"
                  required
                  placeholder="Ví dụ: 0912 345 678"
                />

                <SelectField
                  label="Hình thức nhận món *"
                  name="orderType"
                  required
                  options={[
                    { label: '🍽️ Ăn tại chỗ (Dine-in)', value: 'dine_in' },
                    { label: '🛍️ Mang về (Takeaway)', value: 'takeaway' },
                  ]}
                />

                <SelectField
                  label="Phương thức thanh toán *"
                  name="paymentMethod"
                  required
                  options={[
                    { label: '💵 Thanh toán tại quầy / COD', value: 'cod' },
                    { label: '💳 Thanh toán Demo (Đã trả tiền)', value: 'demo_paid' },
                  ]}
                />

                <TextAreaField
                  label="Ghi chú chung cho đơn hàng"
                  name="customerNote"
                  placeholder="Thời gian lấy món, yêu cầu phục vụ..."
                />
              </div>

              <div className="mt-6 border-t border-line pt-4 space-y-2">
                <div className="flex justify-between text-sm text-muted">
                  <span>Tổng số món:</span>
                  <span className="font-bold text-ink">{items.reduce((s, i) => s + i.quantity, 0)} món</span>
                </div>
                <div className="flex justify-between text-lg font-black text-ink">
                  <span>TỔNG TIỀN:</span>
                  <span className="text-orange-600">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <SubmitState status={status} errorMessage={errorMessage} successMessage="Đã tạo đơn hàng thành công!" />
                <button
                  type="submit"
                  disabled={status === 'saving'}
                  className="w-full rounded-lg bg-orange-600 py-3.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 active:translate-y-px disabled:opacity-70"
                >
                  {status === 'saving' ? 'Đang tạo đơn...' : 'XÁC NHẬN ĐẶT MÓN'}
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    </>
  )
}
