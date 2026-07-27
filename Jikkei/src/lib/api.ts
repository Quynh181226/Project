import {
  fallbackCategories,
  fallbackEvents,
  fallbackExperiences,
  fallbackFaqs,
  fallbackHomeData,
  fallbackJobs,
  fallbackTickets,
  type EventPost,
  type Experience,
  type ExperienceCategory,
  type FaqItem,
  type JobPost,
  type PublicHomeData,
  type TicketProduct,
} from '../data/publicContent'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.PROD ? '/api' : 'http://127.0.0.1:4000')

type ApiResult = {
  ok: boolean
  message?: string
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

export type AdminExperience = Experience & {
  category_id?: string
  status?: string
  cover_asset_id?: string
  images?: AdminExperienceImage[]
}

export type AdminExperienceImage = {
  id: string
  secure_url: string
  width?: number
  height?: number
  format?: string
  sort_order: number
  created_at?: string
}

export type AdminTicket = TicketProduct & {
  status?: string
}

export type AdminRedirectLink = {
  id: string
  key: string
  label: string
  target_url: string
  description?: string
  is_active: boolean
  created_at?: string
  updated_at?: string
}

export type AdminBanner = {
  id: string
  title: string
  subtitle?: string
  cta_label?: string
  cta_url?: string
  image_asset_id?: string
  placement: string
  sort_order: number
  starts_at?: string
  ends_at?: string
  status?: string
  sample_image_url?: string
}

export type AdminMediaAsset = {
  id: string
  bucket: string
  path: string
  alt_text?: string
  mime_type?: string
  size_bytes?: number
  width?: number
  height?: number
  created_at?: string
}

export type AdminEvent = EventPost & {
  status?: string
  cover_asset_id?: string
}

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
  source_url?: string
  campaign_source?: string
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
    experiences: number
    tickets: number
    events: number
    faqs: number
    jobs: number
    media: number
    banners: number
    redirects: number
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
    experiences: fallbackExperiences.length,
    tickets: fallbackTickets.length,
    events: fallbackEvents.length,
    faqs: fallbackFaqs.length,
    jobs: fallbackJobs.length,
    media: 0,
    banners: fallbackHomeData.heroBanner ? 1 : 0,
    redirects: 1,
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

const fallbackAdminRedirectLinks: AdminRedirectLink[] = [
  {
    id: 'booking-default',
    key: 'booking_default',
    label: 'Đặt vé Jikkei',
    target_url: 'https://example.com/booking',
    description: 'Link redirect đặt vé ngoài hệ thống.',
    is_active: true,
  },
]

const fallbackAdminBanners: AdminBanner[] = [
  {
    id: '88888888-8888-4888-8888-888888888888',
    title: fallbackHomeData.heroBanner.title,
    subtitle: fallbackHomeData.heroBanner.subtitle,
    cta_label: fallbackHomeData.heroBanner.cta_label,
    cta_url: fallbackHomeData.heroBanner.cta_url,
    placement: 'home_hero',
    sort_order: 1,
    status: 'published',
    sample_image_url: fallbackHomeData.heroBanner.sample_image_url,
  },
]

type ApiEnvelope<T> = {
  ok: boolean
  data: T
}

async function getPublicData<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`)

    if (!response.ok) {
      return fallback
    }

    const json = (await response.json()) as ApiEnvelope<T>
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
      message: 'Chưa kết nối được backend. Dữ liệu form vẫn đang ở trạng thái demo.',
    }
  }
}

export function submitContactLead(payload: Record<string, unknown>) {
  return postPublicForm('/public/contact-leads', payload)
}

export function submitB2BQuoteRequest(payload: Record<string, unknown>) {
  return postPublicForm('/public/b2b-quote-requests', payload)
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
    const json = await response.json().catch(() => null) as { ok?: boolean; data?: { answer?: string }; message?: string } | null

    if (!response.ok || !json?.ok || !json.data?.answer) {
      return { ok: false, message: json?.message ?? 'Chatbot tam thoi khong phan hoi duoc.' }
    }

    return { ok: true, answer: json.data.answer }
  } catch {
    return { ok: false, message: 'Chua ket noi duoc chatbot.' }
  }
}

export function getHomeData() {
  return getPublicData<PublicHomeData>('/public/home', fallbackHomeData)
}

export function getExperiencesData() {
  return getPublicData<{ categories: ExperienceCategory[]; experiences: Experience[] }>('/public/experiences', {
    categories: fallbackCategories,
    experiences: fallbackExperiences,
  })
}

export function getTicketsData() {
  return getPublicData<TicketProduct[]>('/public/tickets', fallbackTickets)
}

export function getEventsData() {
  return getPublicData<EventPost[]>('/public/events', fallbackEvents)
}

export function getJobsData() {
  return getPublicData<JobPost[]>('/public/jobs', fallbackJobs)
}

export async function loginAdmin(payload: { email: string; password: string }): Promise<{ ok: true; session: AdminSession } | { ok: false; message: string }> {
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
        accessToken: json.csrfToken,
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
    if (!response.ok || !json?.csrfToken || !json?.admin) {
      return { ok: false }
    }
    return { ok: true, session: { accessToken: json.csrfToken, expiresIn: 0, admin: json.admin } }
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
    // The local state is cleared even when the network is unavailable.
  }
}

async function adminRequest<T>(
  accessToken: string,
  path: string,
  options: RequestInit = {},
  fallback: T,
): Promise<{ ok: true; data: T } | { ok: false; message: string; data: T }> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.method && options.method !== 'GET' ? { 'X-CSRF-Token': accessToken } : {}),
        ...(options.headers ?? {}),
      },
    })
    const json = await response.json()

    if (!response.ok) {
      return { ok: false, message: json.message ?? 'Không lưu được dữ liệu.', data: fallback }
    }

    return { ok: true, data: json.data ?? fallback }
  } catch {
    return { ok: false, message: 'Chưa kết nối được backend admin.', data: fallback }
  }
}

export function getAdminExperiences(accessToken: string) {
  return adminRequest<{ categories: ExperienceCategory[]; experiences: AdminExperience[] }>(
    accessToken,
    '/admin/content/experiences',
    {},
    { categories: fallbackCategories, experiences: fallbackExperiences },
  )
}

export function getAdminSummary(accessToken: string) {
  return adminRequest<AdminSummary>(accessToken, '/admin/content/summary', {}, fallbackAdminSummary)
}

export function saveAdminExperience(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/experiences/${id}` : '/admin/content/experiences', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export async function uploadAdminExperienceImages(accessToken: string, experienceId: string, files: File[]) {
  try {
    const formData = new FormData()
    files.forEach((file) => formData.append('images', file))
    const response = await fetch(`${API_BASE_URL}/admin/content/experiences/${experienceId}/images`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-CSRF-Token': accessToken },
      body: formData,
    })
    const json = await response.json().catch(() => null)
    return response.ok ? { ok: true } : { ok: false, message: json?.message ?? 'Không tải được ảnh.' }
  } catch {
    return { ok: false, message: 'Chưa kết nối được backend admin.' }
  }
}

export async function deleteAdminExperienceImage(accessToken: string, experienceId: string, imageId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/content/experiences/${experienceId}/images/${imageId}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { 'X-CSRF-Token': accessToken },
    })
    const json = await response.json().catch(() => null)
    return response.ok ? { ok: true } : { ok: false, message: json?.message ?? 'Không xóa được ảnh.' }
  } catch {
    return { ok: false, message: 'Chưa kết nối được backend admin.' }
  }
}

export function getAdminTickets(accessToken: string) {
  return adminRequest<AdminTicket[]>(accessToken, '/admin/content/tickets', {}, fallbackTickets)
}

export function saveAdminTicket(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/tickets/${id}` : '/admin/content/tickets', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminRedirectLinks(accessToken: string) {
  return adminRequest<AdminRedirectLink[]>(accessToken, '/admin/content/redirect-links', {}, fallbackAdminRedirectLinks)
}

export function saveAdminRedirectLink(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/redirect-links/${id}` : '/admin/content/redirect-links', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminBanners(accessToken: string) {
  return adminRequest<AdminBanner[]>(accessToken, '/admin/content/banners', {}, fallbackAdminBanners)
}

export function saveAdminBanner(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/banners/${id}` : '/admin/content/banners', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminMediaAssets(accessToken: string) {
  return adminRequest<AdminMediaAsset[]>(accessToken, '/admin/content/media-assets', {}, [])
}

export function saveAdminMediaAsset(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/media-assets/${id}` : '/admin/content/media-assets', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminEvents(accessToken: string) {
  return adminRequest<AdminEvent[]>(accessToken, '/admin/content/events', {}, fallbackEvents)
}

export function saveAdminEvent(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/events/${id}` : '/admin/content/events', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminFaqs(accessToken: string) {
  return adminRequest<AdminFaq[]>(accessToken, '/admin/content/faqs', {}, fallbackFaqs)
}

export function saveAdminFaq(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/faqs/${id}` : '/admin/content/faqs', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function getAdminLeads(accessToken: string, contactPage = 1, b2bPage = 1, pageSize = 10) {
  return adminRequest<AdminLeadsData>(
    accessToken,
    `/admin/content/leads?contactPage=${contactPage}&b2bPage=${b2bPage}&pageSize=${pageSize}`,
    {},
    {
      contacts: { items: [], pagination: { page: contactPage, pageSize, total: 0, totalPages: 1 } },
      b2b: { items: [], pagination: { page: b2bPage, pageSize, total: 0, totalPages: 1 } },
    },
  )
}

export function updateAdminLeadStatus(accessToken: string, type: 'contact' | 'b2b', id: string, status: string) {
  return adminRequest(accessToken, `/admin/content/leads/${type}/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }, null)
}

export function replyToAdminLead(accessToken: string, type: 'contact' | 'b2b', id: string, message: string) {
  return adminRequest(accessToken, `/admin/content/leads/${type}/${id}/reply`, {
    method: 'POST',
    body: JSON.stringify({ message }),
  }, null)
}

export function getAdminCareers(accessToken: string) {
  return adminRequest<{ jobs: AdminJobPost[]; applications: AdminJobApplication[] }>(
    accessToken,
    '/admin/content/careers',
    {},
    { jobs: fallbackJobs, applications: [] },
  )
}

export function saveAdminJobPost(accessToken: string, payload: Record<string, unknown>, id?: string) {
  return adminRequest(accessToken, id ? `/admin/content/careers/jobs/${id}` : '/admin/content/careers/jobs', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(payload),
  }, null)
}

export function updateAdminApplicationStatus(accessToken: string, id: string, status: string) {
  return adminRequest(accessToken, `/admin/content/careers/applications/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }, null)
}
