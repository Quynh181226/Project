import {
  ArrowsClockwise,
  Briefcase,
  CalendarDots,
  ChatCircleDots,
  CurrencyCircleDollar,
  ForkKnife,
  Funnel,
  SignOut,
  ShoppingBag,
  SquaresFour,
  Stack,
  Storefront,
  UserCheck,
} from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { FormField, SelectField, SubmitState, TextAreaField } from '../components/FormField'
import type { FoodStallCategory } from '../data/publicContent'
import {
  getAdminCareers,
  getAdminDishes,
  getAdminFoodEvents,
  getAdminFoodStalls,
  getAdminFaqs,
  getAdminLeads,
  getAdminMe,
  getAdminMenuSets,
  getAdminOrders,
  getAdminSummary,
  loginAdmin,
  logoutAdmin,
  saveAdminDish,
  saveAdminFoodEvent,
  saveAdminFoodStall,
  saveAdminFaq,
  saveAdminJobPost,
  saveAdminMenuSet,
  updateAdminOrderPayment,
  updateAdminOrderStatus,
  type AdminB2BLead,
  type AdminContactLead,
  type AdminDish,
  type AdminFaq,
  type AdminFoodEvent,
  type AdminFoodStall,
  type AdminJobApplication,
  type AdminMenuSet,
  type AdminSession,
  type Order,
} from '../lib/api'

type AdminTab = 'overview' | 'orders' | 'stalls' | 'dishes' | 'menuSets' | 'events' | 'faqs' | 'leads' | 'careers'
type SaveState = 'idle' | 'saving' | 'success' | 'error'

export function AdminPage() {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [loginStatus, setLoginStatus] = useState<SaveState>('idle')
  const [loginMessage, setLoginMessage] = useState('')
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  const [orders, setOrders] = useState<Order[]>([])
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('')
  const [stalls, setStalls] = useState<AdminFoodStall[]>([])
  const [categories, setCategories] = useState<FoodStallCategory[]>([])
  const [dishes, setDishes] = useState<AdminDish[]>([])
  const [menuSets, setMenuSets] = useState<AdminMenuSet[]>([])
  const [events, setEvents] = useState<AdminFoodEvent[]>([])
  const [faqs, setFaqs] = useState<AdminFaq[]>([])
  const [contactLeads, setContactLeads] = useState<AdminContactLead[]>([])
  const [b2bLeads, setB2bLeads] = useState<AdminB2BLead[]>([])

  const [selectedStallId, setSelectedStallId] = useState('')
  const [selectedDishId, setSelectedDishId] = useState('')
  const [selectedMenuSetId, setSelectedMenuSetId] = useState('')
  const [selectedEventId, setSelectedEventId] = useState('')

  const [applications, setApplications] = useState<AdminJobApplication[]>([])

  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    let mounted = true
    getAdminMe().then((res) => {
      if (mounted) {
        if (res.ok) setSession(res.session)
        setCheckingSession(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  const loadData = () => {
    if (!session?.accessToken) return

    getAdminSummary(session.accessToken)
    getAdminOrders(session.accessToken, orderStatusFilter).then((r) => r.ok && setOrders(r.data.items || []))
    getAdminFoodStalls(session.accessToken).then((r) => {
      if (r.ok) {
        setStalls(r.data.foodStalls || [])
        setCategories(r.data.categories || [])
      }
    })
    getAdminDishes(session.accessToken).then((r) => r.ok && setDishes(r.data))
    getAdminMenuSets(session.accessToken).then((r) => r.ok && setMenuSets(r.data))
    getAdminFoodEvents(session.accessToken).then((r) => r.ok && setEvents(r.data))
    getAdminFaqs(session.accessToken).then((r) => r.ok && setFaqs(r.data))
    getAdminLeads(session.accessToken).then((r) => {
      if (r.ok) {
        setContactLeads(r.data.contacts?.items || [])
        setB2bLeads(r.data.b2b?.items || [])
      }
    })
    getAdminCareers(session.accessToken).then((r) => {
      if (r.ok) {
        setApplications(r.data.applications || [])
      }
    })
  }

  useEffect(() => {
    loadData()
  }, [session, orderStatusFilter, activeTab])

  if (checkingSession) {
    return <div className="min-h-screen flex items-center justify-center text-muted font-semibold">Đang kiểm tra phiên làm việc Admin...</div>
  }

  // LOGIN SCREEN
  if (!session) {
    return (
      <div className="min-h-[80dvh] flex items-center justify-center px-4 py-12">
        <form
          onSubmit={async (e) => {
            e.preventDefault()
            setLoginStatus('saving')
            setLoginMessage('Đang kết nối...')
            const formData = new FormData(e.currentTarget)
            const email = (formData.get('email') as string) || ''
            const password = (formData.get('password') as string) || ''

            const result = await loginAdmin({ email, password })
            if (result.ok) {
              setSession(result.session)
              setLoginStatus('idle')
            } else {
              setLoginStatus('error')
              setLoginMessage(result.message)
            }
          }}
          className="w-full max-w-md rounded-2xl border border-line bg-surface p-8 shadow-lg"
        >
          <div className="text-center">
            <span className="inline-grid size-12 place-items-center rounded-xl bg-orange-600 font-black text-white text-xl">
              FC
            </span>
            <h1 className="mt-4 text-2xl font-black text-ink">Quản Trị FoodCourt</h1>
            <p className="mt-1 text-sm text-muted">Đăng nhập tài khoản ban quản lý / gian hàng</p>
          </div>

          <div className="mt-6 space-y-4">
            <FormField label="Email Quản Trị" name="email" type="email" required placeholder="admin@foodcourt.vn" defaultValue="admin@foodcourt.vn" />
            <FormField label="Mật Khẩu" name="password" type="password" required placeholder="••••••••" defaultValue="admin123" />
          </div>

          <div className="mt-6 space-y-3">
            <SubmitState status={loginStatus} errorMessage={loginMessage} successMessage="Đăng nhập thành công" />
            <button
              type="submit"
              disabled={loginStatus === 'saving'}
              className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700 disabled:opacity-70"
            >
              {loginStatus === 'saving' ? 'Đang Đăng Nhập...' : 'ĐĂNG NHẬP ADMIN'}
            </button>
          </div>
        </form>
      </div>
    )
  }

  // ADMIN DASHBOARD SCREEN
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-line pb-6 gap-4">
        <div>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
            Hệ Thống Quản Trị FoodCourt
          </span>
          <h1 className="mt-2 text-3xl font-black text-ink">Bảng Điều Khiển Admin</h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-muted">
            {session.admin.fullName} ({session.admin.email})
          </span>
          <button
            type="button"
            onClick={async () => {
              await logoutAdmin(session.accessToken)
              setSession(null)
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <SignOut size={16} weight="bold" /> Đăng Xuất
          </button>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-line pb-3">
        {[
          { id: 'overview', label: 'Tổng Quan', icon: SquaresFour },
          { id: 'orders', label: 'Quản Lý Đơn Hàng', icon: ShoppingBag, badge: orders.filter((o) => o.status === 'PENDING').length },
          { id: 'stalls', label: 'Gian Hàng', icon: Storefront },
          { id: 'dishes', label: 'Món Ăn', icon: ForkKnife },
          { id: 'menuSets', label: 'Set Menu / Combo', icon: Stack },
          { id: 'events', label: 'Sự Kiện Ẩm Thực', icon: CalendarDots },
          { id: 'faqs', label: 'FAQ Câu Hỏi', icon: ChatCircleDots },
          { id: 'leads', label: 'Yêu Cầu & B2B', icon: UserCheck },
          { id: 'careers', label: 'Tuyển Dụng', icon: Briefcase },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                isActive
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-surface border border-line text-ink hover:bg-paper'
              }`}
            >
              <Icon size={16} weight="bold" />
              {tab.label}
              {tab.badge ? (
                <span className="ml-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-black text-ink">
                  {tab.badge}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      {/* TAB CONTENTS */}
      <div className="mt-8">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
                <span className="text-xs font-bold uppercase text-muted">Đơn Hàng Mới</span>
                <p className="mt-2 text-3xl font-black text-orange-600">{orders.filter((o) => o.status === 'PENDING').length}</p>
                <p className="mt-1 text-xs text-muted">Tổng số đơn: {orders.length}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
                <span className="text-xs font-bold uppercase text-muted">Gian Hàng Ẩm Thực</span>
                <p className="mt-2 text-3xl font-black text-ink">{stalls.length}</p>
                <p className="mt-1 text-xs text-muted">Đang hoạt động</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
                <span className="text-xs font-bold uppercase text-muted">Số Món Ăn</span>
                <p className="mt-2 text-3xl font-black text-ink">{dishes.length}</p>
                <p className="mt-1 text-xs text-muted">Trong thực đơn</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-5 shadow-xs">
                <span className="text-xs font-bold uppercase text-muted">Yêu Cầu B2B / Đặt Tiệc</span>
                <p className="mt-2 text-3xl font-black text-emerald-600">{b2bLeads.length}</p>
                <p className="mt-1 text-xs text-muted">Lead tư vấn đoàn</p>
              </div>
            </div>

            {/* RECENT ORDERS PREVIEW */}
            <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h2 className="text-lg font-black text-ink">Đơn Hàng Gần Đây</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-orange-600 hover:underline"
                >
                  Xem Tất Cả Đơn Hàng →
                </button>
              </div>

              <div className="mt-4 divide-y divide-line">
                {orders.slice(0, 5).map((o) => (
                  <div key={o.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between text-sm gap-2">
                    <div>
                      <span className="font-black text-orange-600">{o.orderCode}</span>
                      <span className="ml-2 font-bold text-ink">{o.customerName} ({o.customerPhone})</span>
                      <span className="ml-2 text-xs text-muted">[{o.orderType === 'dine_in' ? 'Ăn tại chỗ' : 'Mang về'}]</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-ink">{o.totalAmount?.toLocaleString('vi-VN')} đ</span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                        {o.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <Funnel size={18} weight="bold" className="text-orange-600" />
                Lọc theo trạng thái:
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm font-semibold outline-none focus:border-orange-500"
                >
                  <option value="">Tất cả trạng thái</option>
                  <option value="PENDING">Chờ xác nhận (PENDING)</option>
                  <option value="CONFIRMED">Đã xác nhận (CONFIRMED)</option>
                  <option value="PREPARING">Đang chuẩn bị (PREPARING)</option>
                  <option value="READY">Sẵn sàng (READY)</option>
                  <option value="COMPLETED">Hoàn tất (COMPLETED)</option>
                  <option value="CANCELLED">Đã hủy (CANCELLED)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={loadData}
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:underline"
              >
                <ArrowsClockwise size={14} weight="bold" /> Làm mới dữ liệu
              </button>
            </div>

            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="p-8 text-center text-muted font-medium bg-surface border border-line rounded-xl">
                  Chưa có đơn hàng nào theo bộ lọc này.
                </div>
              ) : (
                orders.map((o) => (
                  <div key={o.id} className="rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-line pb-3 gap-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-muted">Mã Đơn</span>
                        <h3 className="text-xl font-black text-orange-600">{o.orderCode}</h3>
                      </div>
                      <div className="sm:text-right">
                        <span className="text-xs text-muted block">Ngày: {new Date(o.createdAt).toLocaleString('vi-VN')}</span>
                        <span className="text-lg font-black text-ink">{o.totalAmount?.toLocaleString('vi-VN')} đ</span>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 text-sm bg-paper p-4 rounded-lg border border-line">
                      <div>
                        <p><strong>Khách hàng:</strong> {o.customerName} - {o.customerPhone}</p>
                        <p><strong>Hình thức:</strong> {o.orderType === 'dine_in' ? 'Ăn tại chỗ' : 'Mang về'}</p>
                      </div>
                      <div>
                        <p>
                          <strong>Thanh toán:</strong>{' '}
                          {o.paymentStatus === 'PAID' ? (
                            <span className="text-emerald-600 font-bold">ĐÃ THANH TOÁN</span>
                          ) : (
                            <span className="text-amber-600 font-bold">CHƯA THANH TOÁN</span>
                          )}
                        </p>
                        {o.customerNote && <p><strong>Ghi chú:</strong> {o.customerNote}</p>}
                      </div>
                    </div>

                    {/* ITEMS */}
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-ink">Chi tiết món đặt:</p>
                      {o.items?.map((it) => (
                        <p key={it.id} className="text-muted">
                          • <span className="font-bold text-ink">{it.itemName}</span> x{it.quantity} = {it.subtotal?.toLocaleString('vi-VN')} đ
                          {it.foodStallName && <span className="ml-1 text-orange-600">({it.foodStallName})</span>}
                          {it.itemNote && <span className="ml-1 italic">[{it.itemNote}]</span>}
                        </p>
                      ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap items-center justify-between border-t border-line pt-4 gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span>Đổi Trạng Thái:</span>
                        <select
                          value={o.status}
                          onChange={async (e) => {
                            const newStatus = e.target.value
                            const res = await updateAdminOrderStatus(session.accessToken, o.id, newStatus)
                            if (res.ok) loadData()
                          }}
                          className="rounded-md border border-line bg-surface px-3 py-1 font-semibold outline-none focus:border-orange-500"
                        >
                          <option value="PENDING">PENDING (Chờ xác nhận)</option>
                          <option value="CONFIRMED">CONFIRMED (Đã xác nhận)</option>
                          <option value="PREPARING">PREPARING (Đang chế biến)</option>
                          <option value="READY">READY (Sẵn sàng)</option>
                          <option value="COMPLETED">COMPLETED (Hoàn tất)</option>
                          <option value="CANCELLED">CANCELLED (Hủy đơn)</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={async () => {
                          const nextPay = o.paymentStatus === 'PAID' ? 'UNPAID' : 'PAID'
                          const res = await updateAdminOrderPayment(session.accessToken, o.id, nextPay)
                          if (res.ok) loadData()
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition ${
                          o.paymentStatus === 'PAID' ? 'bg-slate-700 hover:bg-slate-800' : 'bg-emerald-600 hover:bg-emerald-700'
                        }`}
                      >
                        <CurrencyCircleDollar size={16} weight="bold" />
                        {o.paymentStatus === 'PAID' ? 'Đánh Dấu Chưa Trả' : 'Đánh Dấu ĐÃ THANH TOÁN'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* FOOD STALLS TAB */}
        {activeTab === 'stalls' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Danh Sách Gian Hàng ({stalls.length})</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {stalls.map((s) => (
                  <div key={s.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm space-y-2">
                    <h3 className="font-black text-lg text-ink">{s.name}</h3>
                    <p className="text-xs text-orange-600 font-bold">{s.cuisine_type || 'Ẩm thực'} • {s.location_label}</p>
                    <p className="text-xs text-muted line-clamp-2">{s.summary}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedStallId(s.id)}
                      className="text-xs font-bold text-orange-600 hover:underline pt-2 inline-block"
                    >
                      Sửa Thông Tin →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = Object.fromEntries(fd.entries())
                const res = await saveAdminFoodStall(session.accessToken, payload, selectedStallId || undefined)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                  setSelectedStallId('')
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">{selectedStallId ? 'Cập Nhật Gian Hàng' : 'Thêm Gian Hàng Mới'}</h2>
              <FormField label="Tên Gian Hàng *" name="name" required placeholder="Ví dụ: Phở & Bún Việt" />
              <FormField label="Slug *" name="slug" required placeholder="pho-bun-viet" />
              <SelectField
                label="Danh Mục *"
                name="category_slug"
                options={categories.map((c) => ({ label: c.name, value: c.slug }))}
              />
              <FormField label="Loại Ẩm Thực" name="cuisine_type" placeholder="Việt Nam / Hàn Quốc..." />
              <FormField label="Vị Trí Gian Hàng" name="location_label" placeholder="Gian 01 - Tầng 1" />
              <FormField label="Link Ảnh Mẫu" name="sample_image_url" placeholder="https://..." />
              <TextAreaField label="Mô Tả Ngắn" name="summary" placeholder="Mô tả tóm tắt..." />
              <TextAreaField label="Mô Tả Chi Tiết" name="description" placeholder="Chi tiết dịch vụ..." />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã lưu thông tin gian hàng thành công!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                {selectedStallId ? 'Cập Nhật Gian Hàng' : 'Tạo Gian Hàng Mới'}
              </button>
            </form>
          </div>
        )}

        {/* DISHES TAB */}
        {activeTab === 'dishes' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Danh Sách Món Ăn ({dishes.length})</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {dishes.map((d) => (
                  <div key={d.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm space-y-2">
                    <h3 className="font-black text-base text-ink">{d.name}</h3>
                    <p className="text-xs text-orange-600 font-bold">{d.price_amount?.toLocaleString('vi-VN')} đ / {d.unit || 'Phần'}</p>
                    <p className="text-xs text-muted">{d.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = {
                  ...Object.fromEntries(fd.entries()),
                  price_amount: Number(fd.get('price_amount')),
                }
                const res = await saveAdminDish(session.accessToken, payload, selectedDishId || undefined)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                  setSelectedDishId('')
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">Thêm / Cập Nhật Món Ăn</h2>
              <SelectField
                label="Thuộc Gian Hàng *"
                name="food_stall_id"
                options={stalls.map((s) => ({ label: s.name, value: s.id }))}
              />
              <FormField label="Tên Món Ăn *" name="name" required placeholder="Ví dụ: Phở Bò Tái Nạm" />
              <FormField label="Slug *" name="slug" required placeholder="pho-bo-tai-nam" />
              <FormField label="Giá Bán (VND) *" name="price_amount" type="number" required placeholder="55000" />
              <FormField label="Đơn Vị Tính" name="unit" placeholder="Tô / Phần / Ly" />
              <FormField label="Link Ảnh Món" name="sample_image_url" placeholder="https://..." />
              <TextAreaField label="Mô Tả Món" name="summary" placeholder="Thành phần, hương vị..." />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã lưu thông tin món ăn thành công!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                Lưu Món Ăn
              </button>
            </form>
          </div>
        )}

        {/* MENU SETS TAB */}
        {activeTab === 'menuSets' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Danh Sách Set Menu & Combo ({menuSets.length})</h2>
              <div className="grid gap-4">
                {menuSets.map((m) => (
                  <div key={m.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm space-y-2">
                    <h3 className="font-black text-base text-ink">{m.name}</h3>
                    <p className="text-xs text-orange-600 font-bold">{m.price_amount?.toLocaleString('vi-VN')} đ</p>
                    <p className="text-xs text-muted">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = {
                  ...Object.fromEntries(fd.entries()),
                  price_amount: Number(fd.get('price_amount')),
                }
                const res = await saveAdminMenuSet(session.accessToken, payload, selectedMenuSetId || undefined)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                  setSelectedMenuSetId('')
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">Tạo Combo Set Menu</h2>
              <FormField label="Tên Combo *" name="name" required placeholder="Combo Gia Đình" />
              <FormField label="GiáCombo (VND) *" name="price_amount" type="number" required placeholder="285000" />
              <FormField label="Điều Kiện Áp Dụng" name="conditions" placeholder="Áp dụng cho 3-4 người..." />
              <TextAreaField label="Chi Tiết Các Món Trong Combo *" name="description" required placeholder="Gồm 2 tô phở, 1 đĩa gà..." />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã lưu combo thành công!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                Lưu Set Menu / Combo
              </button>
            </form>
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === 'events' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Danh Sách Sự Kiện ({events.length})</h2>
              <div className="grid gap-4">
                {events.map((ev) => (
                  <div key={ev.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm space-y-2">
                    <h3 className="font-black text-base text-ink">{ev.title}</h3>
                    <p className="text-xs text-orange-600 font-bold">{ev.promotion_label}</p>
                    <p className="text-xs text-muted">{ev.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = Object.fromEntries(fd.entries())
                const res = await saveAdminFoodEvent(session.accessToken, payload, selectedEventId || undefined)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                  setSelectedEventId('')
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">Đăng Sự Kiện Mới</h2>
              <FormField label="Tiêu Đề Sự Kiện *" name="title" required placeholder="Tuần Lễ Ẩm Thực Châu Á" />
              <FormField label="Slug *" name="slug" required placeholder="tuan-le-am-thuc" />
              <FormField label="Nhãn Khuyến Mãi" name="promotion_label" placeholder="HOT / Khuyến Mãi" />
              <FormField label="Link Ảnh Mẫu" name="sample_image_url" placeholder="https://..." />
              <TextAreaField label="Tóm Tắt Sự Kiện" name="summary" placeholder="Mô tả tóm tắt..." />
              <TextAreaField label="Nội Dung Chi Tiết" name="body" placeholder="Nội dung đầy đủ..." />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã tạo sự kiện thành công!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                Đăng Sự Kiện
              </button>
            </form>
          </div>
        )}

        {/* FAQS TAB */}
        {activeTab === 'faqs' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Danh Sách Câu Hỏi FAQ ({faqs.length})</h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <div key={f.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm">
                    <p className="font-bold text-sm text-ink font-black">Q: {f.question}</p>
                    <p className="text-xs text-muted mt-1">A: {f.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = Object.fromEntries(fd.entries())
                const res = await saveAdminFaq(session.accessToken, payload)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">Thêm Câu Hỏi FAQ</h2>
              <FormField label="Câu Hỏi (Question) *" name="question" required placeholder="Cách đặt món?" />
              <TextAreaField label="Câu Trả Lời (Answer) *" name="answer" required placeholder="Trả lời chi tiết..." />
              <FormField label="Phân Loại Category" name="category" placeholder="order / service" />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã lưu FAQ!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                Lưu Câu Hỏi FAQ
              </button>
            </form>
          </div>
        )}

        {/* LEADS & B2B TAB */}
        {activeTab === 'leads' && (
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-ink">Yêu Cầu Báo Giá B2B / Đặt Tiệc Đoàn ({b2bLeads.length})</h2>
              <div className="space-y-3">
                {b2bLeads.map((b) => (
                  <div key={b.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm text-sm space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-black text-orange-600 text-base">{b.organization_name}</span>
                        <span className="ml-2 font-bold text-ink">LH: {b.contact_name} ({b.phone})</span>
                      </div>
                      <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700">
                        {b.status || 'NEW'}
                      </span>
                    </div>
                    <p className="text-xs text-muted">
                      Nhu cầu: {b.request_type} • Số khách: {b.guest_count || 0} • Ngày dự kiến: {b.expected_date || 'Chưa chọn'}
                    </p>
                    {b.message && <p className="text-xs text-ink bg-paper p-2 rounded">Ghi chú: {b.message}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-line pt-6">
              <h2 className="text-xl font-black text-ink">Liên Hệ Hỗ Trợ Khách Hàng ({contactLeads.length})</h2>
              <div className="space-y-3">
                {contactLeads.map((c) => (
                  <div key={c.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="font-bold text-ink">{c.full_name} - {c.phone}</span>
                      <span className="text-xs text-muted">{new Date(c.created_at).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <p className="text-xs text-muted">Nội dung: {c.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CAREERS TAB */}
        {activeTab === 'careers' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-ink mb-3">Hồ Sơ Ứng Viên ({applications.length})</h2>
                <div className="space-y-3">
                  {applications.map((app) => (
                    <div key={app.id} className="rounded-xl border border-line bg-surface p-4 shadow-sm text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-ink">{app.full_name} ({app.email})</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold">{app.status}</span>
                      </div>
                      <p className="text-xs text-muted">SĐT: {app.phone} • Link CV: <a href={app.cv_url} target="_blank" rel="noreferrer" className="text-orange-600 underline">{app.cv_url}</a></p>
                      {app.cover_note && <p className="text-xs text-ink bg-paper p-2 rounded">{app.cover_note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault()
                setSaveState('saving')
                const fd = new FormData(e.currentTarget)
                const payload = Object.fromEntries(fd.entries())
                const res = await saveAdminJobPost(session.accessToken, payload)
                if (res.ok) {
                  setSaveState('success')
                  loadData()
                  e.currentTarget.reset()
                } else {
                  setSaveState('error')
                  setSaveMessage(res.message)
                }
              }}
              className="h-fit rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-black text-ink">Đăng Vị Trí Tuyển Dụng</h2>
              <FormField label="Tên Vị Trí *" name="title" required placeholder="Quản Lý Gian Hàng" />
              <FormField label="Slug *" name="slug" required placeholder="quan-ly-gian-hang" />
              <FormField label="Bộ Phận" name="department" placeholder="Vận Hành / Dịch Vụ" />
              <FormField label="Địa Điểm Work" name="location" placeholder="FoodCourt Trung Tâm" />
              <TextAreaField label="Mô Tả Công Việc *" name="description" required placeholder="Chi tiết công việc..." />
              <TextAreaField label="Yêu Cầu Năng Lực" name="requirements" placeholder="Kinh nghiệm..." />

              <SubmitState status={saveState} errorMessage={saveMessage} successMessage="Đã đăng vị trí tuyển dụng thành công!" />
              <button type="submit" disabled={saveState === 'saving'} className="w-full rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">
                Đăng Tuyển Dụng
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
