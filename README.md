# FoodCourt — Website Đặt Món & Quản Lý Gian Hàng Ẩm Thực

Hệ thống website đặt món trực tuyến và quản lý gian hàng ẩm thực tập trung theo mô hình **Food Court**.

---

## 📌 Tính Năng Cốt Lõi

- **Duyệt Gian Hàng & Món Ăn:** Tìm kiếm gian hàng theo loại hình ẩm thực (Món Việt, Á, Âu, Đồ uống...), xem chi tiết menu & mức giá.
- **Giỏ Hàng & Checkout Nhanh:** Giỏ hàng lưu tạm ở client (Zustand + LocalStorage), đặt hàng Ăn tại bàn / Mang về, thanh toán giả lập COD / Demo Paid không cần tạo tài khoản.
- **Tra Cứu Tiến Độ Đơn Hàng:** Tra cứu theo Mã đơn (VD: `FC8921`) hoặc SĐT với Timeline 5 bước thời gian thực (Chờ xác nhận -> Đã xác nhận -> Đang chuẩn bị -> Sẵn sàng -> Hoàn tất).
- **Đặt Tiệc B2B & Sự Kiện:** Form gửi yêu cầu tiệc đoàn / công ty, xem danh sách bài đăng sự kiện ẩm thực.
- **Admin Dashboard:** Tiếp nhận & cập nhật trạng thái chế biến đơn hàng, xác nhận thanh toán demo, quản lý danh mục Gian hàng, Món ăn, Set Menu Combo, FAQ và Lead.

---

## 🛠 Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS v4, Zustand, Phosphor Icons.
- **Backend:** Java 17, Spring Boot 3, Spring Data JPA, Spring Security (JWT cho Admin).
- **Database:** MySQL 8 (`foodcourt_db`).

---

## 🚀 Hướng Dẫn Khởi Chạy Local

### 1. Chuẩn Bị Môi Trường
- Node.js (v18 trở lên)
- Java Development Kit (JDK 17 trở lên)
- MySQL Server (Port 3306)

### 2. Cấu Hình Cơ Sở Dữ Liệu (MySQL)
Mở MySQL Workbench hoặc CLI và chạy lệnh tạo database:
```sql
CREATE DATABASE foodcourt_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Khởi Chạy Backend (Spring Boot)
1. Mở terminal tại thư mục backend:
   ```bash
   cd JikkeiJavaBackend
   ```
2. Cập nhật thông tin đăng nhập MySQL trong `src/main/resources/application.properties` (nếu MySQL của bạn dùng mật khẩu khác `root`/rỗng):
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```
3. Khởi chạy ứng dụng Java Spring Boot:
   ```bash
   ./mvnw spring-boot:run
   ```
   *Lưu ý:* Khi khởi động lần đầu, Spring Boot sẽ **tự động tạo toàn bộ cấu trúc bảng** (`foodcourt_db`) và **tự động seed dữ liệu mẫu** (gian hàng, món ăn, combo, tài khoản admin).

   Backend sẽ chạy tại: `http://localhost:4000`

### 4. Khởi Chạy Frontend (React Vite)
1. Mở terminal mới tại thư mục frontend:
   ```bash
   cd Jikkei
   ```
2. Cài đặt các gói phụ thuộc và chạy dev server:
   ```bash
   npm install
   npm run dev
   ```
   Frontend sẽ chạy tại: `http://localhost:5173`

---

## 🔑 Tài Khoản Admin Đăng Nhập

Trang quản trị: `http://localhost:5173/admin`

- **Email:** `admin@foodcourt.com`
- **Mật khẩu:** `admin123`

---

## 📂 Cấu Trúc Dự Án

```text
Project/
├── Jikkei/                     # Frontend (React TS + Vite + Tailwind)
├── JikkeiJavaBackend/          # Backend (Java 17 Spring Boot + JPA + MySQL)
├── docs/                       # Tài liệu thiết kế & đặc tả SRS
│   ├── SRS_FoodCourt.md        # Đặc tả SRS, ERD và Use Cases chi tiết
│   ├── TONG_QUAN_WEB.md        # Tổng quan dự án, Sitemap & UI tokens
│   ├── WORKFLOW_TOAN_DU_AN.md  # Workflow toàn bộ hệ thống
│   └── PROJECT_HANDOFF.md      # Hướng dẫn bàn giao dự án
├── AGENTS.md                   # Hướng dẫn & quy tắc dành cho AI Agent
└── README.md                   # Hướng dẫn khởi chạy local
```
