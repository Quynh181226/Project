import {
  fallbackCategories,
  fallbackEvents,
  fallbackFoodStalls,
  fallbackFaqs,
  fallbackHomeData,
  fallbackJobs,
  fallbackMenuSets,
  type FaqItem,
  type FoodEvent,
  type FoodStall,
  type FoodStallCategory,
  type JobPost,
  type MenuSet,
  type Order,
  type PublicHomeData,
} from '../data/publicContent'

export type { Order, OrderItem, OrderStatus, PaymentStatus } from '../data/publicContent'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.PROD ? '/api' : 'http://127.0.0.1:4000')

type ApiResult<T = void> = {
  ok: boolean
  message?: string
  data?: T
}

type PublicFormErrorResponse = {
  message?: string
  errors?: Record<string, string[] | undefined>
}

export type WebsiteChatMessage = {
  role: 'user' | 'model'
  content: string
}

export type AdminSession = {
  accessToken: string
  expiresIn: number
  admin: {
    id: string
    email: string
    fullName: string
    role: string
  }
}

export type AdminFoodStall = FoodStall & {
  category_id?: string
  status?: string
}
export type AdminExperience = AdminFoodStall

export type AdminDish = {
  id: string
  food_stall_id: string
  food_stall_name?: string
  name: string
  slug: string
  summary?: string
  description?: string
  price_amount: number
  unit?: string
  sample_image_url?: string
  is_available: boolean
  is_featured: boolean
  sort_order: number
}

export type AdminMenuSet = MenuSet & {
  status?: string
}
export type AdminTicket = AdminMenuSet

export type AdminFoodEvent = FoodEvent & {
  status?: string
}
export type AdminEvent = AdminFoodEvent

export type AdminFaq = FaqItem & {
  status?: string
}

export type AdminContactLead = {
  id: string
  full_name: string
  email?: string
  phone?: string
  request_type: string
  message: string
  status: string
  created_at: string
}

export type AdminB2BLead = {
  id: string
  organization_name: string
  contact_name: string
  email?: string
  phone: string
  request_type: string
  expected_date?: string
  guest_count?: number
  fnb_required: boolean
  message?: string
  status: string
  created_at: string
}

export type LeadPagination = {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type AdminLeadsData = {
  contacts: { items: AdminContactLead[]; pagination: LeadPagination }
  b2b: { items: AdminB2BLead[]; pagination: LeadPagination }
}

export type AdminJobPost = JobPost & {
  status?: string
}

export type AdminJobApplication = {
  id: string
  job_post_id?: string
  full_name: string
  email: string
  phone?: string
  cv_url?: string
  cover_note?: string
  status: string
  created_at: string
  job?: {
    title?: string
  }
}

export type AdminSummary = {
  content: {
    foodStalls: number
    dishes: number
    menuSets: number
    events: number
    faqs: number
    jobs: number
    orders: number
  }
  leads: {
    contacts: number
    contactNew: number
    b2b: number
    b2bNew: number
  }
  applications: {
    total: number
    new: number
  }
}

const fallbackAdminSummary: AdminSummary = {
  content: {
    foodStalls: fallbackFoodStalls.length,
    dishes: 5,
    menuSets: fallbackMenuSets.length,
    events: fallbackEvents.length,
    faqs: fallbackFaqs.length,
    jobs: fallbackJobs.length,
    orders: 0,
  },
  leads: {
    contacts: 0,
    contactNew: 0,
    b2b: 0,
    b2bNew: 0,
  },
  applications: {
    total: 0,
    new: 0,
  },
}

async function getPublicData<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`)
    if (!response.ok) return fallback
    const json = await response.json()
    return json.data ?? fallback
  } catch {
    return fallback
  }
}

async function postPublicForm(path: string, payload: Record<string, unknown>): Promise<ApiResult> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const json = (await response.json().catch(() => null)) as PublicFormErrorResponse | null
      const fieldErrors = Object.entries(json?.errors ?? {})
        .flatMap(([field, errors]) => errors?.map((error) => `${field}: ${error}`) ?? [])
        .slice(0, 3)
        .join(' ')

      return {
        ok: false,
        message: json?.message ?? (fieldErrors || 'Thông tin chưa hợp lệ. Vui lòng kiểm tra lại form.'),
      }
    }

    return { ok: true }
  } catch {
    return {
      ok: false,
      message: 'Chưa kết nối được backend. Vui lòng thử lại sau.',
    }
  }
}

export function submitContactLead(payload: Record<string, unknown>) {
  return postPublicForm('/public/contact-leads', payload)
}

export function submitB2BQuoteRequest(payload: Record<string, unknown>) {
  return postPublicForm('/public/catering-requests', payload)
}

export function submitCateringRequest(payload: Record<string, unknown>) {
  return postPublicForm('/public/catering-requests', payload)
}

export function submitJobApplication(payload: Record<string, unknown>) {
  return postPublicForm('/public/job-applications', payload)
}

export async function askWebsiteChat(message: string, history: WebsiteChatMessage[]) {
  try {
    const response = await fetch(`${API_BASE_URL}/public/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    })
    const json = (await response.json().catch(() => null)) as {
      ok?: boolean
      data?: { answer?: string }
      message?: string
    } | null

    if (!response.ok || !json?.ok || !json.data?.answer) {
      return { ok: false, message: json?.message ?? 'Chatbot tạm thời không phản hồi được.' }
    }

    return { ok: true, answer: json.data.answer }
  } catch {
    return { ok: false, message: 'Chưa kết nối được chatbot.' }
  }
}

// ─── PUBLIC APIS ─────────────────────────────────────────────────────────────

export function getHomeData() {
  return getPublicData<PublicHomeData>('/public/home', fallbackHomeData)
}

export function getFoodStallsData() {
  return getPublicData<{ categories: FoodStallCategory[]; foodStalls: FoodStall[]; experiences?: FoodStall[] }>(
    '/public/food-stalls',
    {
      categories: fallbackCategories,
      foodStalls: fallbackFoodStalls,
      experiences: fallbackFoodStalls,
    }
  )
}
export const getExperiencesData = getFoodStallsData

export function getFoodStallDetail(slug: string) {
  return getPublicData<FoodStall | null>(`/public/food-stalls/${slug}`, null)
}

export function getMenuSetsData() {
  return getPublicData<MenuSet[]>('/public/menu-sets', fallbackMenuSets)
}
export const getTicketsData = getMenuSetsData

export function getFoodEventsData() {
  return getPublicData<FoodEvent[]>('/public/food-events', fallbackEvents)
}
export const getEventsData = getFoodEventsData

export function getJobsData() {
  return getPublicData<JobPost[]>('/public/jobs', fallbackJobs)
}

export function getFaqsData() {
  return getPublicData<FaqItem[]>('/public/faqs', fallbackFaqs)
}

// ─── ORDER APIS (PUBLIC) ──────────────────────────────────────────────────────

export type CreateOrderPayload = {
  customerName: string
  customerPhone: string
  orderType: 'dine_in' | 'takeaway'
  paymentMethod: 'cod' | 'demo_paid'
  customerNote?: string
  items: Array<{
    itemType: 'dish' | 'menu_set'
    itemId: string
    quantity: number
    itemNote?: string
    foodStallId?: string
  }>
}

export async function createOrder(payload: CreateOrderPayload): Promise<ApiResult<{ orderCode: string; order: Order }>> {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const json = await response.json().catch(() => null)
    if (!response.ok || !json?.ok) {
      return {
        ok: false,
        message: json?.message ?? 'Tạo đơn hàng không thành công. Vui lòng kiểm tra lại.',
      }
    }

    return {
      ok: true,
      data: json.data,
    }
  } catch {
    return {
      ok: false,
      message: 'Chưa kết nối được máy chủ đặt món. Vui lòng thử lại sau.',
    }
  }
}

export async function getOrderByCode(code: string): Promise<ApiResult<Order>> {
  try {
    const response = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(code)}`)
    const json = await response.json().catch(() => null)

    if (!response.ok || !json?.ok) {
      return {
        ok: false,
        message: json?.message ?? 'Không tìm thấy đơn hàng với mã này.',
      }
    }

    return {
      ok: true,
      data: json.data,
    }
  } catch {
    return {
      ok: false,
      message: 'Chưa kết nối được máy chủ tra cứu.',
    }
  }
}

export async function trackOrder(keyword: string): Promise<ApiResult<Order[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/orders/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword }),
    })
    const json = await response.json().catch(() => null)

    if (!response.ok || !json?.ok) {
      return {
        ok: false,
        message: json?.message ?? 'Không tìm thấy thông tin đơn hàng.',
      }
    }

    return {
      ok: true,
      data: json.data,
    }
  } catch {
    return {
      ok: false,
      message: 'Chưa kết nối được máy chủ tra cứu.',
    }
  }
}

// ─── ADMIN APIS ──────────────────────────────────────────────────────────────

export async function loginAdmin(payload: {
  email: string
  password: string
}): Promise<{ ok: true; session: AdminSession } | { ok: false; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })
    const json = await response.json()

    if (!response.ok) {
      return { ok: false, message: json.message ?? 'Không đăng nhập được.' }
    }

    return {
      ok: true,
      session: {
        accessToken: json.csrfToken ?? json.token ?? 'demo-token',
        expiresIn: 0,
        admin: json.admin,
      },
    }
  } catch {
    return { ok: false, message: 'Chưa kết nối được backend admin.' }
  }
}

export async function getAdminMe(): Promise<{ ok: true; session: AdminSession } | { ok: false }> {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/auth/me`, {
      credentials: 'include',
    })
    const json = await response.json().catch(() => null)
    if (!response.ok || (!json?.csrfToken && !json?.token) || !json?.admin) {
      return { ok: false }
    }
    return {
      ok: true,
      session: {
        accessToken: json.csrfToken ?? json.token,
        expiresIn: 0,
        admin: json.admin,
      },
    }
  } catch {
    return { ok: false }
  }
}

export async function logoutAdmin(csrfToken: string) {
  try {
    await fetch(`${API_BASE_URL}/admin/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-CSRF-Token': csrfToken },
    })
  } catch {
    // Local state is cleared
  }
}

async function adminRequest<T>(
  accessToken: string,
  path: string,
  options: RequestInit = {},
  fallback: T
): Promise<{ ok: true; data: T } | { ok: false; message: string; data: T }> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.method && options.method !== 'GET' ? { 'X-CSRF-Token': accessToken, Authorization: `Bearer ${accessToken}` } : {}),
        ...(options.headers ?? {}),
      },
    })
    const json = await response.json()

    if (!response.ok) {
      return { ok: false, message: json.message ?? 'Không xử lý được dữ liệu.', data: fallback }
    }

    return { ok: true, data: json.data ?? fallback }
  } catch {
    return { ok: false, message: 'Chưa kết nối được backend admin.', data: fallback }
  }
}

export function getAdminSummary(accessToken: string) {
  return adminRequest<AdminSummary>(accessToken, '/admin/content/summary', {}, fallbackAdminSummary)
}

export function getAdminFoodStalls(accessToken: string) {
  return adminRequest<{ categories: FoodStallCategory[]; foodStalls: FoodStall[] }>(
    accessToken,
    '/admin/content/food-stalls',
    {},
    { categories: fallbackCategories, foodStalls: fallbackFoodStalls }
  )
}
export const getAdminExperiences = getAdminFoodStalls

export function saveAdminFoodStall(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/food-stalls/${id}` : '/admin/content/food-stalls',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}
export const saveAdminExperience = saveAdminFoodStall

export function getAdminDishes(accessToken: string, foodStallId?: string) {
  const query = foodStallId ? `?foodStallId=${foodStallId}` : ''
  return adminRequest<AdminDish[]>(accessToken, `/admin/content/dishes${query}`, {}, [])
}

export function saveAdminDish(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/dishes/${id}` : '/admin/content/dishes',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}

export function getAdminMenuSets(accessToken: string) {
  return adminRequest<AdminMenuSet[]>(accessToken, '/admin/content/menu-sets', {}, fallbackMenuSets)
}
export const getAdminTickets = getAdminMenuSets

export function saveAdminMenuSet(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/menu-sets/${id}` : '/admin/content/menu-sets',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}
export const saveAdminTicket = saveAdminMenuSet

export function getAdminFoodEvents(accessToken: string) {
  return adminRequest<AdminFoodEvent[]>(accessToken, '/admin/content/food-events', {}, fallbackEvents)
}
export const getAdminEvents = getAdminFoodEvents

export function saveAdminFoodEvent(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/food-events/${id}` : '/admin/content/food-events',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}
export const saveAdminEvent = saveAdminFoodEvent

export function getAdminFaqs(accessToken: string) {
  return adminRequest<AdminFaq[]>(accessToken, '/admin/content/faqs', {}, fallbackFaqs)
}

export function saveAdminFaq(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/faqs/${id}` : '/admin/content/faqs',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}

// ─── ADMIN ORDERS APIS ───────────────────────────────────────────────────────

export function getAdminOrders(accessToken: string, status?: string, page = 1, pageSize = 10) {
  const query = [
    status ? `status=${status}` : '',
    `page=${page}`,
    `pageSize=${pageSize}`,
  ]
    .filter(Boolean)
    .join('&')

  return adminRequest<{ items: Order[]; pagination: LeadPagination }>(
    accessToken,
    `/admin/orders?${query}`,
    {},
    { items: [], pagination: { page, pageSize, total: 0, totalPages: 1 } }
  )
}

export function updateAdminOrderStatus(accessToken: string, orderId: string, status: string) {
  return adminRequest(
    accessToken,
    `/admin/orders/${orderId}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    },
    null
  )
}

export function updateAdminOrderPayment(accessToken: string, orderId: string, paymentStatus: string) {
  return adminRequest(
    accessToken,
    `/admin/orders/${orderId}/payment`,
    {
      method: 'PATCH',
      body: JSON.stringify({ paymentStatus }),
    },
    null
  )
}

// ─── ADMIN LEADS & CAREERS APIS ──────────────────────────────────────────────

export function getAdminLeads(accessToken: string, contactPage = 1, b2bPage = 1, pageSize = 10) {
  return adminRequest<AdminLeadsData>(
    accessToken,
    `/admin/content/leads?contactPage=${contactPage}&b2bPage=${b2bPage}&pageSize=${pageSize}`,
    {},
    {
      contacts: { items: [], pagination: { page: contactPage, pageSize, total: 0, totalPages: 1 } },
      b2b: { items: [], pagination: { page: b2bPage, pageSize, total: 0, totalPages: 1 } },
    }
  )
}

export function updateAdminLeadStatus(accessToken: string, type: 'contact' | 'b2b', id: string, status: string) {
  return adminRequest(
    accessToken,
    `/admin/content/leads/${type}/${id}/status`,
    {
      method: 'PUT',
      body: JSON.stringify({ status }),
    },
    null
  )
}

export function replyToAdminLead(accessToken: string, type: 'contact' | 'b2b', id: string, message: string) {
  return adminRequest(
    accessToken,
    `/admin/content/leads/${type}/${id}/reply`,
    {
      method: 'POST',
      body: JSON.stringify({ message }),
    },
    null
  )
}

export function getAdminCareers(accessToken: string) {
  return adminRequest<{ jobs: AdminJobPost[]; applications: AdminJobApplication[] }>(
    accessToken,
    '/admin/content/careers',
    {},
    { jobs: fallbackJobs, applications: [] }
  )
}

export function saveAdminJobPost(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(
    accessToken,
    id ? `/admin/content/careers/jobs/${id}` : '/admin/content/careers/jobs',
    {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    },
    null
  )
}

export function updateAdminApplicationStatus(accessToken: string, id: string, status: string) {
  return adminRequest(
    accessToken,
    `/admin/content/careers/applications/${id}/status`,
    {
      method: 'PUT',
      body: JSON.stringify({ status }),
    },
    null
  )
}
