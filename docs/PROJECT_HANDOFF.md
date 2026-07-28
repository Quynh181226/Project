# Project Handoff - FoodCourt

Ngày cập nhật: 2026-07-28

## 1. Tổng Quan

**FoodCourt** là website đặt món trực tuyến và quản lý gian hàng ẩm thực theo mô hình food court. Scope dự án bao gồm:
- **Public Website:** Khám phá gian hàng, xem menu món ăn, giỏ hàng client-side (Zustand), quy trình checkout đặt món (Ăn tại bàn / Mang về, COD / Demo Paid), tra cứu đơn hàng bằng Mã đơn hoặc SĐT.
- **Admin Dashboard:** Tiếp nhận đơn hàng thời gian thực, đổi trạng thái đơn (Chờ xác nhận -> Đã xác nhận -> Đang chuẩn bị -> Sẵn sàng -> Hoàn tất), đánh dấu thanh toán demo, quản lý gian hàng, món ăn, combo set menu, sự kiện và tiệc B2B.

Hệ thống **không tích hợp cổng thanh toán thật** (VNPay, Momo...) và **không yêu cầu tài khoản khách hàng public**.

---

## 2. Thư Mục Chính

| Đường dẫn | Vai trò |
|---|---|
| `Jikkei` | Frontend React TSX + Vite + Tailwind CSS |
| `JikkeiJavaBackend` | Backend Java 17 + Spring Boot 3 + Spring Data JPA + MySQL |
| `docs/SRS_FoodCourt.md` | Tài liệu đặc tả yêu cầu SRS, ERD và Use Cases chi tiết |
| `docs/TONG_QUAN_WEB.md` | Tổng quan hệ thống, Sitemap & UI Design Tokens |
| `docs/WORKFLOW_TOAN_DU_AN.md` | Hướng dẫn workflow toàn bộ dự án từ A-Z |
| `AGENTS.md` | Quy tắc & hướng dẫn làm việc cho AI Agent |
| `README.md` | Hướng dẫn khởi chạy local dự án |

---

## 3. Cách Chạy Local

### A. Database (MySQL)
Tạo database tên `foodcourt_db` trong MySQL local (port 3306):
```sql
CREATE DATABASE foodcourt_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### B. Backend (Spring Boot)
```bash
cd JikkeiJavaBackend
./mvnw spring-boot:run
```
Backend tự động tạo cấu trúc bảng JPA và seed sẵn dữ liệu mẫu khi khởi động lần đầu tại: `http://localhost:4000`.

### C. Frontend (React Vite)
```bash
cd Jikkei
npm install
npm run dev
```
Frontend ứng dụng chạy tại: `http://localhost:5173`.

---

## 4. Tài Khoản Admin Quản Trị

- **URL Admin:** `/admin`
- **Email:** `admin@foodcourt.com`
- **Password:** `admin123`

---

## 5. Danh Sách Route Public & Admin

| Route | Tên Trang / Mục |
|---|---|
| `/` | Trang chủ khu ẩm thực FoodCourt |
| `/gian-hang` | Danh sách gian hàng ẩm thực |
| `/gian-hang/:slug` | Chi tiết gian hàng & Menu món ăn |
| `/thuc-don` | Set Menu Combo ưu đãi |
| `/su-kien` | Sự kiện & Khuyến mãi ẩm thực |
| `/b2b` | Yêu cầu báo giá đặt tiệc đoàn B2B |
| `/checkout` | Xem giỏ hàng & Đặt hàng |
| `/tra-cuu-don` | Tra cứu tiến độ đơn hàng |
| `/gioi-thieu` | Giới thiệu câu chuyện thương hiệu |
| `/lien-he` | FAQ & Form liên hệ |
| `/tuyen-dung` | Tuyển dụng nhân sự gian hàng |
| `/admin` | Dashboard quản trị đơn hàng & nội dung |
