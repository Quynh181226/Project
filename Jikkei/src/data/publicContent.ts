export type FoodStallCategory = {
  id: string
  name: string
  slug: string
  description: string
  sort_order: number
}
export type ExperienceCategory = FoodStallCategory

export type Dish = {
  id: string
  food_stall_id: string
  food_stall_name?: string
  name: string
  slug: string
  summary?: string
  description?: string
  price_amount: number
  price: number
  unit?: string
  sample_image_url?: string
  image_url?: string
  is_available: boolean
  is_featured: boolean
  sort_order: number
}

export type FoodStall = {
  id: string
  category_slug: string
  name: string
  slug: string
  summary: string
  description: string
  cuisine_type: string
  age_range?: string
  location_label: string
  opening_hours?: string
  duration_minutes?: number
  is_featured: boolean
  sort_order: number
  sample_image_url: string
  dishes?: Dish[]
  images?: Array<{
    id: string
    secure_url: string
    width?: number
    height?: number
    format?: string
    sort_order: number
  }>
}
export type Experience = FoodStall

export type MenuSet = {
  id: string
  name: string
  description: string
  price_amount: number
  currency: string
  conditions: string
  booking_url: string
  sort_order: number
  sample_image_url?: string
}
export type TicketProduct = MenuSet

export type FoodEvent = {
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
export type EventPost = FoodEvent

export type FaqItem = {
  id: string
  question: string
  answer: string
  category: string
  sort_order: number
}

export type HeroBanner = {
  id: string
  title: string
  subtitle: string
  cta_label: string
  cta_url: string
  sample_image_url: string
}

export type PublicHomeData = {
  heroBanner: HeroBanner
  featuredFoodStalls: FoodStall[]
  featuredExperiences?: FoodStall[]
  menuSets: MenuSet[]
  ticketProducts?: MenuSet[]
  latestEvents: FoodEvent[]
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

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED'
export type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED'

export type OrderItem = {
  id: string
  orderId: string
  itemType: 'dish' | 'menu_set'
  itemId: string
  itemName: string
  foodStallId?: string
  foodStallName?: string
  quantity: number
  unitPrice: number
  subtotal: number
  itemNote?: string
}

export type Order = {
  id: string
  orderCode: string
  customerName: string
  customerPhone: string
  orderType: 'dine_in' | 'takeaway'
  paymentMethod: 'cod' | 'demo_paid'
  status: OrderStatus
  paymentStatus: PaymentStatus
  totalAmount: number
  customerNote?: string
  cancelReason?: string
  createdAt: string
  updatedAt: string
  items: OrderItem[]
}

export const fallbackCategories: FoodStallCategory[] = [
  {
    id: 'cat-viet',
    name: 'Ẩm thực Việt Nam',
    slug: 'am-thuc-viet',
    description: 'Các món ăn đậm đà bản sắc vùng miền từ Phở, Bún chả đến Cơm tấm.',
    sort_order: 1,
  },
  {
    id: 'cat-asian',
    name: 'Món Á Hấp Dẫn',
    slug: 'mon-a',
    description: 'Thưởng thức Ramen Nhật Bản, Dimsum Hồng Kông, Tokbokki Hàn Quốc.',
    sort_order: 2,
  },
  {
    id: 'cat-streetfood',
    name: 'Ăn Vặt & Tráng Miệng',
    slug: 'an-vat',
    description: 'Trà sữa, chè truyền thống, bánh mì nướng và nước ép trái cây tươi.',
    sort_order: 3,
  },
]

export const fallbackFoodStalls: FoodStall[] = [
  {
    id: 'stall-pho-viet',
    category_slug: 'am-thuc-viet',
    name: 'Phở & Bún Việt',
    slug: 'pho-bun-viet',
    summary: 'Quầy ẩm thực Phở truyền thống Hà Nội, bún bò Huế thơm lừng chuẩn vị.',
    description: 'Chuyên các món nước truyền thống Việt Nam với nước dùng hầm xương kỹ 12 tiếng, bánh phở tươi mềm và thịt bò tươi ngon.',
    cuisine_type: 'Việt Nam',
    location_label: 'Gian 01 - Tầng 1',
    opening_hours: '08:00 - 22:00',
    is_featured: true,
    sort_order: 1,
    sample_image_url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1200&q=80',
    dishes: [
      {
        id: 'dish-pho-bo',
        food_stall_id: 'stall-pho-viet',
        food_stall_name: 'Phở & Bún Việt',
        name: 'Phở Bò Tái Nạm',
        slug: 'pho-bo-tai-nam',
        summary: 'Nước dùng đậm đà, thịt bò tái mềm ngọt.',
        description: 'Tô phở nóng hổi gồm thịt bò tái nạm, hành lá, ngò rí và quẩy giòn.',
        price_amount: 55000,
        price: 55000,
        unit: 'Tô',
        sample_image_url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
        is_available: true,
        is_featured: true,
        sort_order: 1,
      },
      {
        id: 'dish-bun-bo-hue',
        food_stall_id: 'stall-pho-viet',
        food_stall_name: 'Phở & Bún Việt',
        name: 'Bún Bò Huế Đặc Biệt',
        slug: 'bun-bo-hue-dac-biet',
        summary: 'Vị cay nồng đặc trưng mắm ruốc Huế.',
        description: 'Tô bún bò huế đầy đặn chả lá, nạm bò, huyết và rau sống tươi mát.',
        price_amount: 60000,
        price: 60000,
        unit: 'Tô',
        sample_image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        is_available: true,
        is_featured: true,
        sort_order: 2,
      },
    ],
  },
  {
    id: 'stall-tokbokki-korea',
    category_slug: 'mon-a',
    name: 'K-Street Food',
    slug: 'k-street-food',
    summary: 'Món ăn đường phố Hàn Quốc: Bánh gạo cay Tokbokki, Gà rán sốt cay.',
    description: 'Gian hàng mang đậm phong cách Seoul với các món gà sốt ngọt cay, kimbap cuốn tay và súp chả cá nóng hổi.',
    cuisine_type: 'Hàn Quốc',
    location_label: 'Gian 05 - Tầng 1',
    opening_hours: '10:00 - 22:00',
    is_featured: true,
    sort_order: 2,
    sample_image_url: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=1200&q=80',
    dishes: [
      {
        id: 'dish-ga-ran-sot-cay',
        food_stall_id: 'stall-tokbokki-korea',
        food_stall_name: 'K-Street Food',
        name: 'Gà Rán Sốt Cay Hàn Quốc',
        slug: 'ga-ran-sot-cay',
        summary: 'Gà giòn rụm phủ sốt cay ngọt chuẩn vị Seoul.',
        description: 'Phần gà 5 miếng đùi và cánh chiên giòn, phủ mật ong và ớt Gochujang.',
        price_amount: 79000,
        price: 79000,
        unit: 'Phần',
        sample_image_url: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
        is_available: true,
        is_featured: true,
        sort_order: 1,
      },
      {
        id: 'dish-tokbokki-phu-phomai',
        food_stall_id: 'stall-tokbokki-korea',
        food_stall_name: 'K-Street Food',
        name: 'Tokbokki Phủ Phô Mai',
        slug: 'tokbokki-phu-phomai',
        summary: 'Bánh gạo dẻo mịn nướng lớp phô mai Mozzarella.',
        description: 'Bánh gạo dẻo, chả cá Hàn Quốc xào sốt cay dẻo quánh phủ phô mai béo ngậy.',
        price_amount: 65000,
        price: 65000,
        unit: 'Đĩa',
        sample_image_url: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80',
        is_available: true,
        is_featured: false,
        sort_order: 2,
      },
    ],
  },
  {
    id: 'stall-tra-sua-dimsum',
    category_slug: 'an-vat',
    name: 'Boba & Sweet Treats',
    slug: 'boba-sweet-treats',
    summary: 'Trà sữa trân hoàng gia, chè bưởi, crepe hoa quả và đồ uống thanh mát.',
    description: 'Góc giải khát lý tưởng sau khi thưởng thức món chính. Menu đa dạng với các loại trà trái cây tươi, bingsu và bánh ngọt.',
    cuisine_type: 'Tráng miệng & Đồ uống',
    location_label: 'Gian 08 - Trung tâm',
    opening_hours: '08:30 - 22:30',
    is_featured: false,
    sort_order: 3,
    sample_image_url: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=1200&q=80',
    dishes: [
      {
        id: 'dish-tra-sua-tran-chau',
        food_stall_id: 'stall-tra-sua-dimsum',
        food_stall_name: 'Boba & Sweet Treats',
        name: 'Trà Sữa Trân Châu Ô Long',
        slug: 'tra-sua-tran-chau-o-long',
        summary: 'Trà Ô long đượm hương hòa cùng kem sữa béo nhẹ.',
        description: 'Ly 700ml vị trà sảng khoái kết hợp trân châu đường đen dẻo quánh.',
        price_amount: 39000,
        price: 39000,
        unit: 'Ly',
        sample_image_url: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=800&q=80',
        is_available: true,
        is_featured: true,
        sort_order: 1,
      },
    ],
  },
]
export const fallbackExperiences = fallbackFoodStalls

export const fallbackMenuSets: MenuSet[] = [
  {
    id: 'set-family-combo',
    name: 'Combo Gia Đình Vui Vẻ (3-4 người)',
    description: 'Bao gồm: 2 tô Phở Bò Tái Nạm, 1 đĩa Tokbokki Phủ Phô Mai, 1 phần Gà Rán Sốt Cay và 4 ly Trà Sữa.',
    price_amount: 285000,
    currency: 'VND',
    conditions: 'Tiết kiệm 15% so với gọi món lẻ. Áp dụng ăn tại chỗ hoặc mang về.',
    booking_url: '#',
    sort_order: 1,
    sample_image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'set-office-lunch',
    name: 'Set Cơm Trưa Văn Phòng Năng Lượng',
    description: 'Bao gồm: 1 suất Cơm Tấm Sườn Bì Chả đặc biệt + 1 bát Canh Chua + 1 ly Trà Đào Sả Sắc.',
    price_amount: 75000,
    currency: 'VND',
    conditions: 'Áp dụng khung giờ 10:30 - 14:00 hàng ngày từ Thứ 2 đến Thứ 6.',
    booking_url: '#',
    sort_order: 2,
    sample_image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'set-party-b2b',
    name: 'Gói Tiệc Buffet Á-Âu Cho Đoàn (Từ 15 người)',
    description: 'Thực đơn tự chọn gồm 10 món mặn + 3 món tráng miệng + đồ uống refill không giới hạn.',
    price_amount: 199000,
    currency: 'VND',
    conditions: 'Vui lòng gửi form Đặt tiệc B2B trước 24h để FoodCourt chuẩn bị khu vực riêng.',
    booking_url: '/b2b',
    sort_order: 3,
    sample_image_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
  },
]
export const fallbackTickets = fallbackMenuSets

export const fallbackEvents: FoodEvent[] = [
  {
    id: 'event-street-food-fest',
    title: 'Tuần Lễ Ẩm Thực Đường Phố Châu Á',
    slug: 'tuan-le-am-thuc-duong-pho-chau-a',
    summary: 'Quy tụ hơn 50 gian hàng với món ăn đường phố nổi tiếng Việt - Hàn - Nhật - Thái.',
    body: 'Sự kiện mang đến trải nghiệm vị giác bùng nổ cùng vô số chương trình ưu đãi mua 1 tặng 1, voucher giảm 20% cho nhóm khách trên 4 người.',
    event_start_at: '2026-08-01T02:00:00.000Z',
    event_end_at: '2026-08-10T14:00:00.000Z',
    promotion_label: 'Sự kiện HOT',
    sample_image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-20T03:00:00.000Z',
  },
  {
    id: 'event-lunch-discount',
    title: 'Happy Lunch Hour - Giảm 15% Toàn Bộ Thực Đơn',
    slug: 'happy-lunch-hour',
    summary: 'Ưu đãi giờ vàng trưa từ 11h - 13h30 dành cho dân văn phòng và sinh viên.',
    body: 'Áp dụng cho toàn bộ các quầy ăn tại FoodCourt khi quét mã đặt món trên ứng dụng web.',
    event_start_at: '2026-07-25T02:00:00.000Z',
    event_end_at: '2026-08-31T14:00:00.000Z',
    promotion_label: 'Khuyến mãi',
    sample_image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    published_at: '2026-07-22T03:30:00.000Z',
  },
]

export const fallbackFaqs: FaqItem[] = [
  {
    id: 'faq-order',
    question: 'Đặt món tại FoodCourt có cần đăng nhập tài khoản không?',
    answer: 'Không cần! Khách hàng chỉ cần chọn món, điền Tên + SĐT để nhận Mã Đơn Hàng (Order Code) và theo dõi trạng thái món ăn.',
    category: 'order',
    sort_order: 1,
  },
  {
    id: 'faq-pickup',
    question: 'Tôi có thể chọn hình thức nhận món nào?',
    answer: 'FoodCourt hỗ trợ 2 hình thức: Ăn tại chỗ (Dine-in) và Mang về (Takeaway).',
    category: 'service',
    sort_order: 2,
  },
  {
    id: 'faq-b2b',
    question: 'Quy trình đặt tiệc hoặc đặt cọc cho đoàn đông như thế nào?',
    answer: 'Quý khách vui lòng gửi form Đặt tiệc B2B trên website, bộ phận tư vấn FoodCourt sẽ liên hệ lại trong vòng 30 phút.',
    category: 'b2b',
    sort_order: 3,
  },
]

export const fallbackJobs: JobPost[] = [
  {
    id: 'job-1',
    title: 'Quản Lý Khu Vực Gian Hàng (Food Court Manager)',
    slug: 'quan-ly-khu-vuc-gian-hang',
    department: 'Vận Hành',
    location: 'FoodCourt Trung Tâm',
    employment_type: 'Full-time',
    description: 'Chịu trách nhiệm vận hành khu ăn uống, đảm bảo tiêu chuẩn vệ sinh an toàn thực phẩm và chất lượng dịch vụ.',
    requirements: 'Có từ 2 năm kinh nghiệm quản lý nhà hàng hoặc khu ẩm thực.',
    benefits: 'Lương thưởng hấp dẫn, bảo hiểm đầy đủ, chế độ thăng tiến rõ ràng.',
    published_at: '2026-07-20T04:00:00.000Z',
  },
  {
    id: 'job-2',
    title: 'Nhân Viên Phục Vụ & Hỗ Trợ Đặt Món',
    slug: 'nhan-vien-phuc-vu',
    department: 'Dịch Vụ Khách Hàng',
    location: 'FoodCourt Trung Tâm',
    employment_type: 'Part-time / Full-time',
    description: 'Hướng dẫn khách hàng đặt món, hỗ trợ dọn dẹp bàn ăn và giao nhận suất ăn.',
    requirements: 'Nhanh nhẹn, trung thực, giao tiếp thân thiện.',
    benefits: 'Đào tạo kỹ năng chuyên nghiệp, phụ cấp ăn ca và linh hoạt ca làm.',
    published_at: '2026-07-22T04:30:00.000Z',
  },
]

export const fallbackHomeData: PublicHomeData = {
  heroBanner: {
    id: 'banner-home-hero',
    title: 'FOODCOURT AM THUC DA DANG',
    subtitle: 'Hệ thống gian hàng ẩm thực hiện đại - Đặt món nhanh, không cần chờ đợi.',
    cta_label: 'Khám phá gian hàng',
    cta_url: '/gian-hang',
    sample_image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
  },
  featuredFoodStalls: fallbackFoodStalls,
  featuredExperiences: fallbackFoodStalls,
  menuSets: fallbackMenuSets,
  ticketProducts: fallbackMenuSets,
  latestEvents: fallbackEvents,
}

export const formatPrice = (amount: number, currency: string = 'VND') => {
  if (amount <= 0) {
    return 'Liên hệ báo giá'
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatTicketPrice = (item: MenuSet) => {
  return formatPrice(item.price_amount, item.currency)
}
