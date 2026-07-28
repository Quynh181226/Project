# Tổng Quan Web FoodCourt

## Mục Lục
1. [Định Hướng Dự Án](#1-định-hướng-dự-án)
2. [Đối Tượng Sử Dụng](#2-đối-tượng-sử-dụng)
3. [Tính Năng Cốt Lõi](#3-tính-năng-cốt-lõi)
4. [Sitemap Chi Tiết](#4-sitemap-chi-tiết)
5. [Thiết Kế UI & Visual System](#5-thiết-kế-ui--visual-system)
6. [Kiến Trúc Kỹ Thuật (Tech Stack)](#6-kiến-trúc-kỹ-thuật-tech-stack)
7. [Phạm Vi Không Làm (Non-Goals)](#7-phạm-vi-không-làm-non-goals)

---

## 1. Định Hướng Dự Án

**FoodCourt** là nền tảng website đặt món trực tuyến và quản lý gian hàng ẩm thực tập trung. Dự án được thiết kế nhằm mang lại trải nghiệm đặt món hiện đại, nhanh chóng cho khách hàng tại các trung tâm ẩm thực, đồng thời cung cấp công cụ vận hành hiệu quả cho ban quản lý khu ẩm thực và các chủ gian hàng.

Website hỗ trợ khách hàng duyệt danh sách gian hàng, chọn món ăn, đặt hàng trực tiếp (Ăn tại bàn hoặc Mang về) mà không bắt buộc tạo tài khoản, và cho phép tra cứu trạng thái đơn hàng thời gian thực.

---

## 2. Đối Tượng Sử Dụng

1. **Khách hàng Mua Lẻ (Public Users):**
   - Khám phá gian hàng, menu món ăn, combo ưu đãi và các sự kiện ẩm thực.
   - Chọn món vào giỏ hàng, tiến hành checkout và thanh toán giả lập / COD.
   - Theo dõi tiến độ đơn hàng qua Mã đơn hoặc SĐT.

2. **Khách hàng Đoàn / Doanh nghiệp (B2B):**
   - Gửi yêu cầu đặt tiệc B2B (tiệc công ty, sinh nhật, đoàn du lịch, trường học).

3. **Chủ Gian Hàng & Ban Quản Lý (Admin):**
   - Đăng nhập hệ thống quản trị trung tâm để tiếp nhận đơn hàng mới.
   - Cập nhật trạng thái chế biến món ăn và trạng thái thanh toán.
   - Quản lý danh mục gian hàng, món ăn, set menu combo, sự kiện và tin nhắn liên hệ.

---

## 3. Tính Năng Cốt Lõi

1. **Khám phá Gian hàng & Thực đơn:** Trình bày danh sách gian hàng ẩm thực theo từng phong cách (Món Việt, Á, Âu, Đồ uống...), trang chi tiết từng gian hàng kèm danh sách món ăn.
2. **Giỏ hàng Thông minh Client-side:** Lưu trữ giỏ hàng trong `localStorage`, cho phép thêm/sửa/xoá món, thêm ghi chú cho từng món ăn.
3. **Luồng Checkout Đặt món Nhanh:** Nhập tên, SĐT, chọn Ăn tại bàn (Dine-in) hoặc Mang về (Takeaway), chọn phương thức thanh toán COD hoặc Thanh toán Demo.
4. **Tra cứu Trạng thái Đơn hàng:** Nhập Mã đơn (VD: `FC8921`) hoặc SĐT để xem tiến độ đơn hàng qua Timeline 5 bước (Chờ xác nhận -> Đã xác nhận -> Đang chuẩn bị -> Sẵn sàng -> Hoàn tất).
5. **Đăng ký Đặt tiệc B2B:** Form thu thập thông tin báo giá tiệc đoàn.
6. **Dashboard Quản trị Admin:** Hệ thống CRUD quản lý Đơn hàng, Gian hàng, Món ăn, Set Menu Combo, Sự kiện ẩm thực, FAQ, Khách hàng B2B và Tuyển dụng.

---

## 4. Sitemap Chi Tiết

### A. Khu Vực Public (Khách Hàng)

| Trang | Route | Mục Tiêu & Mô Tả |
|---|---|---|
| Trang Chủ | `/` | Banner nổi bật, thống kê gian hàng, món nổi bật, combo ưu đãi & sự kiện. |
| Gian Hàng Ẩm Thực | `/gian-hang` | Danh sách gian hàng, bộ lọc theo loại hình ẩm thực. |
| Chi Tiết Gian Hàng | `/gian-hang/:slug` | Thông tin gian hàng, vị trí, danh sách món ăn kèm nút thêm giỏ. |
| Thực Đơn & Set Menu | `/thuc-don` | Các gói Combo / Set Menu dành cho nhóm và gia đình. |
| Sự Kiện Ẩm Thực | `/su-kien` | Bài viết sự kiện, ưu đãi ẩm thực, chương trình khuyến mãi. |
| Đặt Tiệc B2B | `/b2b` | Form nhận yêu cầu báo giá đặt tiệc đoàn / doanh nghiệp. |
| Checkout & Đặt Hàng | `/checkout` | Xem lại giỏ hàng, nhập thông tin khách và tiến hành gửi đơn hàng. |
| Tra Cứu Đơn Hàng | `/tra-cuu-don` | Tra cứu tiến độ đơn hàng theo Mã đơn hoặc Số điện thoại. |
| Giới Thiệu | `/gioi-thieu` | Câu chuyện thương hiệu FoodCourt, không gian & giá trị dịch vụ. |
| Liên Hệ & FAQ | `/lien-he` | Câu hỏi thường gặp, hotline hỗ trợ, bản đồ chỉ đường & form liên hệ. |
| Tuyển Dụng | `/tuyen-dung` | Tin tuyển dụng nhân sự gian hàng & form nộp hồ sơ. |

### B. Khu Vực Quản Trị (Admin)

| Trang / Tab | Route | Mục Tiêu & Mô Tả |
|---|---|---|
| Đăng Nhập Admin | `/admin` (chưa auth) | Form xác thực tài khoản quản trị viên. |
| Tổng Quan | `/admin` (tab Tổng quan) | Dashboard tổng quan đơn hàng mới, gian hàng, doanh thu demo. |
| Quản Lý Đơn Hàng | `/admin` (tab Đơn hàng) | Xem danh sách đơn, lọc theo trạng thái, cập nhật trạng thái & thanh toán. |
| Quản Lý Gian Hàng | `/admin` (tab Gian hàng) | Thêm/sửa/ẩn các gian hàng ẩm thực. |
| Quản Lý Món Ăn | `/admin` (tab Món ăn) | Thêm/sửa món ăn, cập nhật giá, tình trạng hết món (`is_available`). |
| Quản Lý Set Menu | `/admin` (tab Combo) | Thêm/sửa các gói combo ưu đãi. |
| Quản Lý Sự Kiện | `/admin` (tab Sự kiện) | Tạo bài viết sự kiện, ưu đãi ẩm thực. |
| FAQ & Khách Hàng | `/admin` (tab FAQ/Lead) | Quản lý câu hỏi FAQ, xử lý lead liên hệ & đơn đặt tiệc B2B. |

---

## 5. Thiết Kế UI & Visual System

- **Phong cách:** Modern, Vibrant & Appetite-inducing (Tạo cảm giác ngon miệng và hiện đại).
- **Màu sắc chủ đạo (Primary Color):** Cam Ấm (`#ea580c`, Tailwind `orange-600` / CSS `--color-primary`).
- **Màu phụ:** Cam Đậm (`#c2410c`), Vàng Nắng (`#f59e0b`), Đỏ San Hộ (`#ef4444`).
- **Nền & Bề mặt:** Nền xám nhạt (`#f8fafc`), bề mặt thẻ trắng (`#ffffff`), đường viền xám nhẹ (`#e2e8f0`).
- **Typography:** System Sans-serif (Aptos, Segoe UI, sans-serif), dễ đọc trên cả mobile và desktop.
- **Hệ Icon:** Phosphor Icons (`@phosphor-icons/react`), đảm bảo tính đồng bộ chuẩn xác.

---

## 6. Kiến Trúc Kỹ Thuật (Tech Stack)

- **Frontend:**
  - Framework: React 18 + TypeScript + Vite.
  - Styling: Tailwind CSS v4 (với Vanilla CSS tokens).
  - Routing: React Router v6.
  - State Management: Zustand (Giỏ hàng `cartStore` với LocalStorage Persistence).
  - Icons: `@phosphor-icons/react`.
- **Backend:**
  - Framework: Java 17 + Spring Boot 3 + Spring Data JPA.
  - Security & Auth: Spring Security + JWT Authentication cho Admin API.
  - Database: MySQL 8 (Tên Database: `foodcourt_db`).
- **Kiến trúc giao tiếp:** RESTful API (`/api/food-stalls`, `/api/dishes`, `/api/orders`...).

---

## 7. Phạm Vi Không Làm (Non-Goals)

- Không tích hợp cổng thanh toán trực tiếp trực tuyến (VNPay, Momo, Stripe) - Sử dụng thanh toán giả lập Demo / COD.
- Không yêu cầu khách hàng đăng ký / đăng nhập tài khoản cá nhân.
- Không phát triển ứng dụng di động Native (React Native, Flutter) - Tập trung vào Responsive Web App.
- Không kết nối phần cứng máy in hoá đơn nhà bếp POS.
