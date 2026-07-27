export type ExperienceCategory = {
  id: string
  name: string
  slug: string
  description: string
  sort_order: number
}

export type Experience = {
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
  images?: Array<{
    id: string
    secure_url: string
    width?: number
    height?: number
    format?: string
    sort_order: number
  }>
}

export type TicketProduct = {
  id: string
  name: string
  description: string
  price_amount: number
  currency: string
  conditions: string
  booking_url: string
  sort_order: number
}

export type EventPost = {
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

export type FaqItem = {
  id: string
  question: string
  answer: string
  category: string
  sort_order: number
}

export type PublicHomeData = {
  heroBanner: HeroBanner
  featuredExperiences: Experience[]
  ticketProducts: TicketProduct[]
  latestEvents: EventPost[]
}

export type HeroBanner = {
  id: string
  title: string
  subtitle: string
  cta_label: string
  cta_url: string
  sample_image_url: string
}

export type JobPost = {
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

export const fallbackCategories: ExperienceCategory[] = [
  {
    id: 'cat-play',
    name: 'Trò chơi & vận động',
    slug: 'tro-choi',
    description: 'Các khu vận động, thử thách nhẹ và trò chơi phù hợp gia đình.',
    sort_order: 1,
  },
  {
    id: 'cat-family',
    name: 'Gia đình & trẻ em',
    slug: 'gia-dinh',
    description: 'Không gian an toàn, dễ tiếp cận cho trẻ em và phụ huynh.',
    sort_order: 2,
  },
  {
    id: 'cat-fnb',
    name: 'F&B & tiện ích',
    slug: 'fnb',
    description: 'Điểm nghỉ, ăn uống, tiện ích và dịch vụ hỗ trợ chuyến đi.',
    sort_order: 3,
  },
]

export const fallbackExperiences: Experience[] = [
  {
    id: 'exp-adventure-gate',
    category_slug: 'tro-choi',
    name: 'Adventure Gate',
    slug: 'adventure-gate',
    summary: 'Cụm trò chơi vận động với các thử thách nhẹ, phù hợp nhóm bạn và gia đình.',
    description: 'Adventure Gate tạo điểm bắt đầu năng động cho khách mới đến Jikkei, gồm các thử thách có mức độ khó tăng dần và khu cho hướng dẫn viên hỗ trợ.',
    age_range: 'Từ 8 tuổi',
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
    summary: 'Khu vui chơi trong nhà với hoạt động nhẹ, ưu tiên an toàn và quan sát của phụ huynh.',
    description: 'Kids Harbor phục vụ trẻ em nhỏ với bể bóng, khu lắp ghép, khu đọc sách nhanh và nhân sự hỗ trợ tại điểm.',
    age_range: '3-10 tuổi',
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
    summary: 'Khu ăn uống tập trung, dễ đặt điểm hẹn cho đoàn và gia đình.',
    description: 'Food Court gồm các quầy đồ ăn nhanh, nước uống, khu ngồi nghỉ và gói F&B có thể cấu hình cho khách đoàn.',
    age_range: 'Mọi độ tuổi',
    location_label: 'Trung tâm công viên',
    duration_minutes: 60,
    is_featured: false,
    sort_order: 3,
    sample_image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  },
]

export const fallbackTickets: TicketProduct[] = [
  {
    id: 'ticket-standard',
    name: 'Vé vào cổng tiêu chuẩn',
    description: 'Phù hợp khách lẻ và gia đình đi trong ngày.',
    price_amount: 180000,
    currency: 'VND',
    conditions: 'Áp dụng cho 1 khách, chưa bao gồm một số dịch vụ F&B và trò chơi tính phí riêng.',
    booking_url: 'https://example.com/booking',
    sort_order: 1,
  },
  {
    id: 'ticket-family',
    name: 'Combo gia đình',
    description: 'Gói tham quan cho 2 người lớn và 2 trẻ em.',
    price_amount: 620000,
    currency: 'VND',
    conditions: 'Cần xuất trình thông tin xác nhận khi đổi vé tại cổng.',
    booking_url: 'https://example.com/booking',
    sort_order: 2,
  },
  {
    id: 'ticket-group',
    name: 'Gói đoàn trường học/doanh nghiệp',
    description: 'Giá tham khảo cho đoàn, cần liên hệ để chốt số lượng và dịch vụ đi kèm.',
    price_amount: 0,
    currency: 'VND',
    conditions: 'Báo giá riêng theo ngày đi, số lượng khách, F&B và nhu cầu sự kiện.',
    booking_url: 'https://example.com/booking',
    sort_order: 3,
  },
]

export const fallbackEvents: EventPost[] = [
  {
    id: 'event-summer',
    title: 'Summer Play Week',
    slug: 'summer-play-week',
    summary: 'Tuần trải nghiệm hè với mini game, voucher F&B và check-in theo chủ đề.',
    body: 'Chương trình dự kiến phục vụ khách gia đình trong mùa hè, tập trung vào các hoạt động ngắn, dễ tham gia và dễ chia sẻ trên mạng xã hội.',
    event_start_at: '2026-07-10T02:00:00.000Z',
    event_end_at: '2026-07-17T14:00:00.000Z',
    promotion_label: 'Hè 2026',
    sample_image_url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-07T03:00:00.000Z',
  },
  {
    id: 'event-school',
    title: 'School Group Day',
    slug: 'school-group-day',
    summary: 'Gói tham quan theo lớp với lịch trình gợi ý và khu tập trung riêng.',
    body: 'Nội dung hướng đến đối tác trường học, giúp giáo viên dễ hình dung lịch trình, điểm tập trung và cách yêu cầu báo giá.',
    event_start_at: '2026-08-01T02:00:00.000Z',
    event_end_at: '2026-08-31T14:00:00.000Z',
    promotion_label: 'B2B',
    sample_image_url: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-07T03:30:00.000Z',
  },
]

export const fallbackFaqs: FaqItem[] = [
  {
    id: 'faq-ticket',
    question: 'Jikkei có bán vé trực tiếp trên website không?',
    answer: 'Website chỉ giới thiệu giá vé và chuyển khách sang hệ thống bán vé ngoài khi bấm đặt vé.',
    category: 'ticket',
    sort_order: 1,
  },
  {
    id: 'faq-b2b',
    question: 'Doanh nghiệp hoặc trường học cần báo giá riêng thì làm sao?',
    answer: 'Đối tác có thể gửi form B2B, admin sẽ liên hệ lại để xác nhận số lượng, ngày đi và dịch vụ cần kèm.',
    category: 'b2b',
    sort_order: 2,
  },
]

export const fallbackJobs: JobPost[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    title: 'Content Marketing Executive',
    slug: 'content-marketing-executive',
    department: 'Marketing',
    location: 'Hybrid',
    employment_type: 'Full-time',
    description: 'Phụ trách nội dung website, sự kiện, ưu đãi và kênh social của Jikkei.',
    requirements: 'Có khả năng viết nội dung rõ ràng, nắm bắt hành trình khách hàng và biết phối hợp với thiết kế.',
    benefits: 'Môi trường linh hoạt, được tham gia xây dựng thương hiệu từ giai đoạn đầu.',
    published_at: '2026-07-07T04:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    title: 'Guest Support Staff',
    slug: 'guest-support-staff',
    department: 'Operations',
    location: 'Jikkei Park',
    employment_type: 'Part-time',
    description: 'Hỗ trợ khách tại khu trải nghiệm, hướng dẫn thông tin và tiếp nhận yêu cầu cơ bản.',
    requirements: 'Thân thiện, giao tiếp tốt, có thể làm việc theo ca cuối tuần.',
    benefits: 'Đào tạo tại chỗ, phụ cấp theo ca và môi trường dịch vụ trẻ trung.',
    published_at: '2026-07-07T04:30:00.000Z',
  },
]

export const fallbackHomeData: PublicHomeData = {
  heroBanner: {
    id: 'banner-home-hero',
    title: 'Jikkei Park Experience',
    subtitle: 'Một website giới thiệu rõ ràng cho hành trình vui chơi trọn ngày.',
    cta_label: 'Khám phá trải nghiệm',
    cta_url: '/trai-nghiem',
    sample_image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80',
  },
  featuredExperiences: fallbackExperiences.filter((item) => item.is_featured),
  ticketProducts: fallbackTickets,
  latestEvents: fallbackEvents,
}

export const formatTicketPrice = (ticket: TicketProduct) => {
  if (ticket.price_amount <= 0) {
    return 'Liên hệ báo giá'
  }

  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: ticket.currency,
    maximumFractionDigits: 0,
  }).format(ticket.price_amount)
}
