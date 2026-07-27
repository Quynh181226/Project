# Tổng quan web Jikkei

## Định hướng

Jikkei là website giới thiệu cho khu vui chơi / công viên / khu phức hợp giải trí. Website tập trung vào việc giúp khách hiểu nhanh nơi này có gì, giá vé ra sao, sự kiện nào đang diễn ra và làm thế nào để liên hệ hoặc đặt vé.

Website không xử lý thanh toán trực tiếp. Nút đặt vé chỉ redirect sang hệ thống bán vé ngoài.

## Đối tượng sử dụng

- Khách vãng lai: xem thông tin, trải nghiệm, giá vé, sự kiện, liên hệ.
- Khách thành viên: sau này có thể đăng nhập để xem lịch sử, ưu đãi hoặc hồ sơ.
- Đối tác B2B: trường học, công ty du lịch, doanh nghiệp tổ chức sự kiện.
- Ứng viên: xem tuyển dụng và nộp CV.
- Chủ dự án / admin: cập nhật nội dung, banner, giá vé hiển thị, sự kiện và lead.

## Tính năng cốt lõi

1. Trang chủ giới thiệu thương hiệu, CTA đặt vé và điểm nổi bật.
2. Trang giới thiệu tổng quan, tầm nhìn, sứ mệnh và điểm khác biệt.
3. Trang trải nghiệm gồm khu vui chơi, trò chơi, F&B, tiện ích và thư viện hình ảnh.
4. Trang giá vé hiển thị vé/combo và redirect sang hệ thống bán vé.
5. Trang sự kiện, tin tức, khuyến mãi và chiến dịch marketing.
6. Trang B2B với thông tin gói đoàn và form yêu cầu báo giá.
7. Trang liên hệ gồm FAQ, hotline, bản đồ, social và form hỗ trợ.
8. Trang tuyển dụng và form nộp CV.
9. Admin đơn giản cho nội dung, banner, giá vé hiển thị, sự kiện và lead.
10. SEO metadata, sitemap, social sharing và tracking cơ bản.

## Trang UI

| Trang | Route | Mục tiêu |
|---|---|---|
| Trang chủ | `/` | Tạo ấn tượng đầu tiên và dẫn khách đến trải nghiệm, giá vé, B2B hoặc liên hệ. |
| Giới thiệu | `/gioi-thieu` | Kể câu chuyện thương hiệu và năng lực vận hành. |
| Trải nghiệm | `/trai-nghiem` | Trình bày các khu vực, trò chơi, dịch vụ và tiện ích. |
| Giá vé | `/gia-ve` | Hiển thị vé/combo và nút redirect đặt vé. |
| Sự kiện | `/su-kien` | Tin tức, khuyến mãi, landing page chiến dịch. |
| B2B | `/b2b` | Thu lead đoàn, trường học, doanh nghiệp. |
| Liên hệ | `/lien-he` | Hỗ trợ khách, FAQ, bản đồ, social. |

## Style UI dùng chung

- Theme chính: sáng, sạch, năng động.
- Màu chính: teal `#008f8c`.
- Màu phụ: deep teal `#055d66`, sun yellow `#f6b13d`, coral `#ef6f61`.
- Nền: `#f8fafc`, surface trắng, border xanh xám nhạt.
- Font: system sans-serif, ưu tiên dễ đọc.
- Radius: 8px cho button/card/panel.
- Icon: Phosphor Icons, dùng một hệ icon duy nhất.
- Layout: responsive grid, section rộng tối đa `max-w-7xl`, ưu tiên khả năng scan.
- CTA: rõ ràng, contrast tốt, không để text xuống dòng trên desktop.

## Kiến trúc dự kiến

- Frontend: React TSX + Vite + Tailwind CSS.
- Routing: React Router.
- State nhỏ: Zustand.
- Backend: Node.js API.
- Database/Auth/Storage: Supabase.
- Ticketing: redirect sang hệ thống ngoài.
- Admin: CRUD đơn giản cho nội dung, banner, sự kiện, giá vé hiển thị và lead.

## Phạm vi không làm

- Không xây hệ thống thanh toán trực tiếp.
- Không xuất vé trực tiếp.
- Không xây POS/F&B.
- Không xây CRM đầy đủ.
- Không xây app mobile native.
- Không xây dashboard nội bộ phức tạp.
