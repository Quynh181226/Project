export type ExperienceCategoryDto = {
  id: string
  name: string
  slug: string
  description: string
  sort_order: number
}

export type ExperienceDto = {
  id: string
  category_slug: string
  name: string
  slug: string
  summary: string
  description: string
  age_range: string
  location_label: string
  duration_minutes: number
  is_featured: boolean
  sort_order: number
  sample_image_url: string
}

export type TicketProductDto = {
  id: string
  name: string
  description: string
  price_amount: number
  currency: string
  conditions: string
  booking_url: string
  sort_order: number
}

export type EventPostDto = {
  id: string
  title: string
  slug: string
  summary: string
  body: string
  event_start_at: string
  event_end_at: string
  promotion_label: string
  sample_image_url: string
  published_at: string
}

export type FaqItemDto = {
  id: string
  question: string
  answer: string
  category: string
  sort_order: number
}

export type JobPostDto = {
  id: string
  title: string
  slug: string
  department: string
  location: string
  employment_type: string
  description: string
  requirements: string
  benefits: string
  published_at: string
}

export type HeroBannerDto = {
  id: string
  title: string
  subtitle: string
  cta_label: string
  cta_url: string
  sample_image_url: string
}

export const fallbackHeroBanner: HeroBannerDto = {
  id: 'banner-home-hero',
  title: 'Jikkei Park Experience',
  subtitle: 'Mot website gioi thieu ro rang cho hanh trinh vui choi tron ngay.',
  cta_label: 'Kham pha trai nghiem',
  cta_url: '/trai-nghiem',
  sample_image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80',
}

export const fallbackExperienceCategories: ExperienceCategoryDto[] = [
  {
    id: 'cat-play',
    name: 'Tro choi va van dong',
    slug: 'tro-choi',
    description: 'Cac khu van dong, thu thach nhe va tro choi phu hop gia dinh.',
    sort_order: 1,
  },
  {
    id: 'cat-family',
    name: 'Gia dinh va tre em',
    slug: 'gia-dinh',
    description: 'Khu trai nghiem an toan, de tiep can cho tre em va phu huynh.',
    sort_order: 2,
  },
  {
    id: 'cat-fnb',
    name: 'F&B va tien ich',
    slug: 'fnb',
    description: 'Diem nghi, an uong, tien ich va dich vu ho tro chuyen di.',
    sort_order: 3,
  },
]

export const fallbackExperiences: ExperienceDto[] = [
  {
    id: 'exp-adventure-gate',
    category_slug: 'tro-choi',
    name: 'Adventure Gate',
    slug: 'adventure-gate',
    summary: 'Cum tro choi van dong voi cac thu thach nhe, phu hop nhom ban va gia dinh.',
    description: 'Adventure Gate tao diem bat dau nang dong cho khach moi den Jikkei, gom cac thu thach co muc do kho tang dan va khu cho huong dan vien ho tro.',
    age_range: 'Tu 8 tuoi',
    location_label: 'Khu A',
    duration_minutes: 35,
    is_featured: true,
    sort_order: 1,
    sample_image_url: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'exp-kids-harbor',
    category_slug: 'gia-dinh',
    name: 'Kids Harbor',
    slug: 'kids-harbor',
    summary: 'Khu vui choi trong nha voi hoat dong nhe, uu tien an toan va quan sat cua phu huynh.',
    description: 'Kids Harbor phuc vu tre em nho voi be bong, khu lap ghep, khu doc sach nhanh va nhan su ho tro tai diem.',
    age_range: '3-10 tuoi',
    location_label: 'Khu B',
    duration_minutes: 45,
    is_featured: true,
    sort_order: 2,
    sample_image_url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'exp-food-court',
    category_slug: 'fnb',
    name: 'Jikkei Food Court',
    slug: 'jikkei-food-court',
    summary: 'Khu an uong tap trung, de dat diem hen cho doan va gia dinh.',
    description: 'Food Court gom cac quay do an nhanh, nuoc uong, khu ngoi nghi va goi F&B co the cau hinh cho khach doan.',
    age_range: 'Moi do tuoi',
    location_label: 'Trung tam cong vien',
    duration_minutes: 60,
    is_featured: false,
    sort_order: 3,
    sample_image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  },
]

export const fallbackTicketProducts: TicketProductDto[] = [
  {
    id: 'ticket-standard',
    name: 'Ve vao cong tieu chuan',
    description: 'Phu hop khach le va gia dinh di trong ngay.',
    price_amount: 180000,
    currency: 'VND',
    conditions: 'Ap dung cho 1 khach, chua bao gom mot so dich vu F&B va tro choi tinh phi rieng.',
    booking_url: 'https://example.com/booking',
    sort_order: 1,
  },
  {
    id: 'ticket-family',
    name: 'Combo gia dinh',
    description: 'Goi tham quan cho 2 nguoi lon va 2 tre em.',
    price_amount: 620000,
    currency: 'VND',
    conditions: 'Can xuat trinh thong tin xac nhan khi doi ve tai cong.',
    booking_url: 'https://example.com/booking',
    sort_order: 2,
  },
  {
    id: 'ticket-group',
    name: 'Goi doan truong hoc/doanh nghiep',
    description: 'Gia tham khao cho doan, can lien he de chot so luong va dich vu di kem.',
    price_amount: 0,
    currency: 'VND',
    conditions: 'Bao gia rieng theo ngay di, so luong khach, F&B va nhu cau su kien.',
    booking_url: 'https://example.com/booking',
    sort_order: 3,
  },
]

export const fallbackEventPosts: EventPostDto[] = [
  {
    id: 'event-summer',
    title: 'Summer Play Week',
    slug: 'summer-play-week',
    summary: 'Tuan trai nghiem he voi mini game, voucher F&B va check-in theo chu de.',
    body: 'Chuong trinh du kien phuc vu khach gia dinh trong mua he, tap trung vao cac hoat dong ngan, de tham gia va de chia se tren mang xa hoi.',
    event_start_at: '2026-07-10T02:00:00.000Z',
    event_end_at: '2026-07-17T14:00:00.000Z',
    promotion_label: 'He 2026',
    sample_image_url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-07T03:00:00.000Z',
  },
  {
    id: 'event-school',
    title: 'School Group Day',
    slug: 'school-group-day',
    summary: 'Goi tham quan theo lop voi lich trinh goi y va khu tap trung rieng.',
    body: 'Noi dung huong den doi tac truong hoc, giup giao vien de hinh dung lich trinh, diem tap trung va cach yeu cau bao gia.',
    event_start_at: '2026-08-01T02:00:00.000Z',
    event_end_at: '2026-08-31T14:00:00.000Z',
    promotion_label: 'B2B',
    sample_image_url: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-07T03:30:00.000Z',
  },
]

export const fallbackFaqItems: FaqItemDto[] = [
  {
    id: 'faq-ticket',
    question: 'Jikkei co ban ve truc tiep tren website khong?',
    answer: 'Website chi gioi thieu gia ve va chuyen khach sang he thong ban ve ngoai khi bam dat ve.',
    category: 'ticket',
    sort_order: 1,
  },
  {
    id: 'faq-b2b',
    question: 'Doanh nghiep hoac truong hoc can bao gia rieng thi lam sao?',
    answer: 'Doi tac co the gui form B2B, admin se lien he lai de xac nhan so luong, ngay di va dich vu can kem.',
    category: 'b2b',
    sort_order: 2,
  },
]

export const fallbackJobPosts: JobPostDto[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    title: 'Content Marketing Executive',
    slug: 'content-marketing-executive',
    department: 'Marketing',
    location: 'Ho Chi Minh City',
    employment_type: 'Full-time',
    description: 'Phu trach noi dung website, su kien, uu dai va kenh social cua Jikkei.',
    requirements: 'Co kha nang viet noi dung ro rang, nam bat hanh trinh khach hang va biet phoi hop voi thiet ke.',
    benefits: 'Moi truong linh hoat, duoc tham gia xay dung thuong hieu tu giai doan dau.',
    published_at: '2026-07-07T04:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    title: 'Guest Support Staff',
    slug: 'guest-support-staff',
    department: 'Operations',
    location: 'Jikkei Park',
    employment_type: 'Part-time',
    description: 'Ho tro khach tai khu trai nghiem, huong dan thong tin va tiep nhan yeu cau co ban.',
    requirements: 'Than thien, giao tiep tot, co the lam viec theo ca cuoi tuan.',
    benefits: 'Dao tao tai cho, phu cap theo ca va moi truong dich vu tre trung.',
    published_at: '2026-07-07T04:30:00.000Z',
  },
]
