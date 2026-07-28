# Workflow Toàn Dự Án FoodCourt

## Mục Lục
1. [Tổng Quan & Mục Tiêu Dự Án](#1-tổng-quan--mục-tiêu-dự-án)
2. [Sơ Đồ Luồng Nghiệp Vụ Chính](#2-sơ-đồ-luồng-nghiệp-vụ-chính)
3. [Luồng Khám Phá Gian Hàng & Món Ăn](#3-luồng-khám-phá-gian-hàng--món-ăn)
4. [Luồng Quản Lý Giỏ Hàng (Client State)](#4-luồng-quản-lý-giỏ-hàng-client-state)
5. [Luồng Checkout & Đặt Hàng giả lập](#5-luồng-checkout--đặt-hàng-giả-lập)
6. [Luồng Tra Cứu & Theo Dõi Đơn Hàng](#6-luồng-tra-cứu--theo-dõi-đơn-hàng)
7. [Luồng Sự Kiện & Đặt Tiệc B2B](#7-luồng-sự-kiện--đặt-tiệc-b2b)
8. [Luồng Quản Trị Admin](#8-luồng-quản-trị-admin)
9. [Quy Trình Kiểm Thử & Chạy Local](#9-quy-trình-kiểm-thử--chạy-local)

---

## 1. Tổng Quan & Mục Tiêu Dự Án

**FoodCourt** là hệ thống web đặt món trực tuyến và quản lý đa gian hàng ẩm thực dành cho các trung tâm thương mại, khu ẩm thực tập trung (Food Court).

- **Mục tiêu Khách hàng Public:** Giúp khách tham quan dễ dàng xem danh sách các gian hàng ẩm thực, tra cứu menu/món ăn, tạo giỏ hàng chọn món từ nhiều gian hàng, tiến hành đặt hàng trực tuyến (Ăn tại bàn hoặc Mang về) không cần đăng ký tài khoản và theo dõi trạng thái chế biến thời gian thực.
- **Mục tiêu Quản lý Admin:** Cung cấp giao diện quản trị trung tâm để quản lý đơn hàng theo thời gian thực (xác nhận, chuẩn bị, sẵn sàng, hoàn tất), cập nhật trạng thái thanh toán demo, quản lý các gian hàng, món ăn, set menu combo, sự kiện ẩm thực và yêu cầu đặt tiệc B2B.

---

## 2. Sơ Đồ Luồng Nghiệp Vụ Chính

```
[ Khách hàng ] ──> Duyệt Gian hàng & Món ăn ──> Thêm vào Giỏ hàng
                                                        │
                                                        ▼
[ Đơn hàng mới ] <── Nhập SĐT, Tên, Hình thức nhận <── Checkout
       │
       ├─> Mã Đơn hàng (Ví dụ: FC8921)
       │
       ▼
[ Tra cứu Đơn hàng ] ──> Timeline trạng thái: Chờ XN ──> Đã XN ──> Đang làm ──> Sẵn sàng ──> Hoàn tất
                                                                                          ▲
                                                                                          │
[ Admin Dashboard ] ──> Xem danh sách đơn ──> Cập nhật Trạng thái & Thanh toán Demo ──────┘
```

---

## 3. Luồng Khám Phá Gian Hàng & Món Ăn

1. **Trang Chủ (`/`):**
   - Hero banner giới thiệu khu ẩm thực FoodCourt.
   - Thống kê gian hàng, món ăn nổi bật, set menu combo ưu đãi.
   - Danh sách sự kiện ẩm thực đang diễn ra.

2. **Danh Sách Gian Hàng (`/gian-hang`):**
   - Lọc gian hàng theo danh mục ẩm thực (Món Việt, Món Nhật, Món Hàn, Trà sữa & Tráng miệng, Đồ ăn nhanh...).
   - Hiển thị thông tin tổng quan từng gian hàng (Logo, Banner, Mô tả, Số lượng món ăn).

3. **Chi Tiết Gian Hàng (`/gian-hang/:slug`):**
   - Xem thông tin chi tiết gian hàng, giờ mở cửa, vị trí khu vực.
   - Danh sách tất cả món ăn thuộc gian hàng kèm giá, mô tả và nút "Thêm vào giỏ".

4. **Thực Đơn Tổng Hợp / Set Menu (`/thuc-don`):**
   - Khám phá các combo/set menu tiết kiệm dành cho nhóm bạn hoặc gia đình.
   - Thêm combo trực tiếp vào giỏ hàng.

---

## 4. Luồng Quản Lý Giỏ Hàng (Client State)

- **Công nghệ:** Quản lý state tập trung tại client bằng **Zustand** (store `cartStore.ts`), tự động đồng bộ và persist vào `localStorage` của trình duyệt.
- **Tính năng Giỏ hàng:**
  - Thêm món ăn / combo vào giỏ hàng từ bất kỳ trang nào.
  - Tăng / giảm số lượng từng món ăn.
  - Xoá từng món hoặc làm sạch toàn bộ giỏ hàng (`clearCart`).
  - Ghi chú riêng cho từng món (ví dụ: "Ít đường", "Không hành").
  - Tính toán tự động tổng số lượng món (`totalItems`) và tổng tiền thanh toán (`totalAmount`).
  - Badge số lượng món trên Header navigation.

---

## 5. Luồng Checkout & Đặt Hàng giả lập

1. **Trang Checkout (`/checkout`):**
   - Hiển thị danh sách các món ăn trong giỏ hàng kèm đơn giá và tổng tiền.
   - **Thông tin nhận hàng:**
     - Tên khách hàng (bắt buộc).
     - Số điện thoại (bắt buộc, dùng để tra cứu đơn).
     - Ghi chú đơn hàng (tuỳ chọn).
     - **Hình thức nhận:** `Dine-in` (Ăn tại bàn) hoặc `Takeaway` (Mang về).
     - **Phương thức thanh toán:** `COD` (Thanh toán khi nhận món) hoặc `Demo Paid` (Thanh toán chuyển khoản giả lập).
2. **Xử lý Đặt hàng:**
   - Client gửi request `POST /api/orders` với payload chứa danh sách món (`items`) và thông tin người đặt.
   - Backend sinh mã đơn hàng duy nhất `orderCode` (định dạng `FCxxxxx`).
   - Xoá sạch giỏ hàng client sau khi nhận kết quả thành công từ server.
   - Chuyển sang màn hình **Xác nhận đặt hàng thành công** hiển thị `orderCode` và nút **Tra cứu đơn hàng**.

---

## 6. Luồng Tra Cứu & Theo Dõi Đơn Hàng

1. **Trang Tra Cứu (`/tra-cuu-don`):**
   - Nhập **Mã đơn hàng** (ví dụ: `FC8921`) hoặc **Số điện thoại** đặt hàng.
   - Gọi API `GET /api/orders/{orderCode}` để lấy thông tin đơn hàng hiện tại.
2. **Timeline Trạng Thái Đơn Hàng (5 Bước):**
   - **Chờ xác nhận** (`PENDING`): Đơn hàng mới khởi tạo trên hệ thống.
   - **Đã xác nhận** (`CONFIRMED`): Nhà bếp / Admin đã nhận đơn.
   - **Đang chuẩn bị** (`PREPARING`): Gian hàng đang chế biến món ăn.
   - **Sẵn sàng** (`READY`): Món ăn đã chế biến xong, mời khách tới nhận.
   - **Hoàn tất** (`COMPLETED`): Khách đã nhận món và hoàn tất đơn hàng.
   - *(Nếu huỷ đơn: Trạng thái `CANCELLED`)*.

---

## 7. Luồng Sự Kiện & Đặt Tiệc B2B

1. **Sự Kiện Ẩm Thực (`/su-kien`):**
   - Danh sách các tuần lễ ẩm thực, chương trình giảm giá combo, workshop ẩm thực.
2. **Đặt Tiệc Đoàn / B2B (`/b2b`):**
   - Form đăng ký báo giá cho công ty, trường học, tour du lịch.
   - Khách nhập tên công ty, SĐT, email, ngày tổ chức, số lượng khách, ngân sách/khách.
   - Dữ liệu gửi về backend qua `POST /api/catering-requests` và lưu vào hàng chờ xử lý B2B cho Admin.

---

## 8. Luồng Quản Trị Admin

- **Truy cập Admin:** Route `/admin`, yêu cầu đăng nhập JWT qua `POST /api/admin/auth/login`.
- **Các Chức Năng Quản Trị:**
  1. **Tổng Quan (Dashboard Summary):** Đếm số đơn hàng mới, gian hàng active, doanh thu giả lập, danh sách đơn chờ xử lý.
  2. **Quản Lý Đơn Hàng:**
     - Danh sách đơn hàng sắp xếp theo thời gian mới nhất.
     - Lọc đơn theo trạng thái (`PENDING`, `PREPARING`, `READY`...).
     - Cập nhật trạng thái đơn qua `PATCH /api/admin/orders/{id}/status`.
     - Đánh dấu đã thanh toán demo qua `PATCH /api/admin/orders/{id}/payment`.
  3. **Quản Lý Gian Hàng (`FoodStalls`):** Thêm, sửa thông tin gian hàng, logo, banner, danh mục.
  4. **Quản Lý Món Ăn (`Dishes`):** Thêm món mới, đặt giá, thuộc tính `is_available`, `is_featured`, liên kết với gian hàng.
  5. **Quản Lý Set Menu Combo (`MenuSets`):** Thêm/sửa gói combo ưu đãi.
  6. **Quản Lý Sự Kiện & Tiệc B2B:** Quản lý bài đăng sự kiện, cập nhật trạng thái yêu cầu đặt tiệc B2B.

---

## 9. Quy Trình Kiểm Thử & Chạy Local

### Yêu Cầu Môi Trường
- Node.js v18 trở lên.
- JDK 17 (dành cho Java Spring Boot).
- Database: MySQL Server (hoặc MariaDB) chạy ở port 3306.

### Khởi Chạy Backend (Spring Boot + MySQL)
```bash
cd JikkeiJavaBackend
# Tạo database trong MySQL trước: CREATE DATABASE foodcourt_db;
# Đổi cấu hình trong application.properties nếu cần (username/password)
./mvnw spring-boot:run
```
*Backend lắng nghe tại:* `http://localhost:4000`

### Khởi Chạy Frontend (Vite + React)
```bash
cd Jikkei
npm install
npm run dev
```
*Frontend ứng dụng chạy tại:* `http://localhost:5173`

### Lệnh Kiểm Thử & Build
- Kiểm tra TypeScript & Build Frontend: `cd Jikkei && npm run build`
