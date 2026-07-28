# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS) — DỰ ÁN FOODCOURT

**Tên dự án:** FoodCourt — Website Đặt Món và Quản Lý Gian Hàng Ẩm Thực  
**Mô hình:** Khu phức hợp ẩm thực đa gian hàng (Multi-Stall Food Court)  
**Công nghệ:** React 18, Vite, TypeScript, Tailwind CSS, Java 17, Spring Boot 3, MySQL 8  
**Phiên bản tài liệu:** 2.0 (Chính thức - Hoàn thiện 100%)

---

## MỤC LỤC
1. [Chương 1: Giới Thiệu Tổng Quan Dự Án](#chương-1-giới-thiệu-tổng-quan-dự-án)
2. [Chương 2: Kiến Trúc & Tổng Quan Hệ Thống](#chương-2-kiến-trúc--tổng-quan-hệ-thống)
3. [Chương 3: Đặc Tả Yêu Cầu Chức Năng (Functional Requirements)](#chương-3-đặc-tả-yêu-cầu-chức-năng-functional-requirements)
4. [Chương 4: Thiết Kế Cơ Sở Dữ Liệu & Sơ Đồ ERD](#chương-4-thiết-kế-cơ-sở-dữ-liệu--sơ-đồ-erd)
5. [Chương 5: Chi Tiết Interface REST API Specification](#chương-5-chi-tiết-interface-rest-api-specification)
6. [Chương 6: Yêu Cầu Phi Chức Năng (Non-Functional Requirements)](#chương-6-yêu-cầu-phi-chức-năng-non-functional-requirements)
7. [Chương 7: Hướng Dẫn Khởi Chạy Local & Kiểm Thử](#chương-7-hướng-dẫn-khởi-chạy-local--kiểm-thử)

---

## CHƯƠNG 1: GIỚI THIỆU TỔNG QUAN DỰ ÁN

### 1.1 Mục Đích Tài Liệu
Tài liệu Đặc Tả Yêu Cầu Phần Mềm (Software Requirements Specification - SRS) này mô tả toàn bộ các chức năng, luồng nghiệp vụ, kiến trúc dữ liệu và giao diện API của hệ thống website **FoodCourt**. Tài liệu đóng vai trò là căn cứ kỹ thuật chính thức cho quá trình phát triển, kiểm thử và bàn giao sản phẩm.

### 1.2 Phạm Vi Dự Án
Dự án FoodCourt được xây dựng nhằm phục vụ mô hình khu ẩm thực tập trung bao gồm nhiều gian hàng ẩm thực độc lập. Hệ thống cung cấp hai phân hệ chính:
- **Phân hệ Public Website (Khách hàng):** Duyệt gian hàng, xem danh sách món ăn, tạo giỏ hàng chọn món từ nhiều gian hàng, tiến hành checkout đặt món (Ăn tại bàn hoặc Mang về) không cần tài khoản, chọn hình thức thanh toán giả lập COD/Demo Paid và tra cứu tiến độ đơn hàng theo thời gian thực.
- **Phân hệ Admin Dashboard (Quản trị):** Đăng nhập quản trị bằng JWT Token, tiếp nhận đơn hàng thời gian thực, cập nhật trạng thái chế biến (Chờ xác nhận -> Đang chuẩn bị -> Sẵn sàng -> Hoàn tất), cập nhật trạng thái thanh toán demo, quản lý các gian hàng, món ăn, combo set menu, bài đăng sự kiện ẩm thực và yêu cầu đặt tiệc B2B.

### 1.3 Quy Ước Thuật Ngữ
| Thuật Ngữ | Ý Nghĩa / Mô Tả |
|---|---|
| **FoodStall** | Gian hàng ẩm thực thành viên kinh doanh trong khu FoodCourt. |
| **Dish** | Món ăn lẻ thuộc quản lý của một gian hàng xác định. |
| **MenuSet** | Gói Combo kết hợp nhiều món ăn với mức giá ưu đãi. |
| **Order** | Đơn hàng do khách tạo ra, chứa thông tin người đặt và hình thức nhận. |
| **OrderItem** | Mục hàng chi tiết trong đơn (liên kết món ăn/combo, số lượng, đơn giá, gian hàng). |
| **Dine-in** | Hình thức nhận món: Khách ngồi ăn trực tiếp tại bàn trong khu FoodCourt. |
| **Takeaway** | Hình thức nhận món: Đóng gói mang về. |
| **COD** | Thanh toán tiền mặt khi nhận món tại gian hàng. |
| **Demo Paid** | Thanh toán giả lập qua chuyển khoản ngân hàng (phục vụ demo). |
| **orderCode** | Mã đơn hàng duy nhất dạng `FCxxxxx` (Ví dụ: `FC8921`) dùng để tra cứu. |

---

## CHƯƠNG 2: KIẾN TRÚC & TỔNG QUAN HỆ THỐNG

### 2.1 Kiến Trúc Tầng (Architecture Overview)
Hệ thống FoodCourt được thiết kế theo kiến trúc Client-Server hiện đại, phân tách hoàn toàn giữa Frontend Single Page Application (SPA) và Backend RESTful API Service:
- **Frontend Layer:** React 18 + TypeScript + Vite + Tailwind CSS v4. State quản lý giỏ hàng client bằng Zustand (persist localStorage).
- **Backend Layer:** Java 17 + Spring Boot 3 + Spring Data JPA + Spring Security. Cung cấp chuẩn các REST API endpoint JSON.
- **Database Layer:** MySQL Server 8.0 (Database name: `foodcourt_db`). Lưu trữ toàn bộ thực thể gian hàng, món ăn, đơn hàng và tài khoản.

### 2.2 Sơ Đồ Khối Chức Năng
```text
+-----------------------------------------------------------------------------------+
|                                HỆ THỐNG FOODCOURT                                 |
+-----------------------------------------+-----------------------------------------+
|         KHU VỰC PUBLIC (CLIENT)         |         KHU VỰC ADMIN (QUẢN TRỊ)        |
+-----------------------------------------+-----------------------------------------+
| - Danh sách gian hàng & Tìm kiếm/Lọc   | - Đăng nhập Quản trị viên (JWT Auth)    |
| - Menu món ăn & Chi tiết món            | - Dashboard Thống kê tổng quan đơn hàng |
| - Quản lý Giỏ hàng (Client Zustand)     | - Quản lý Trạng thái Đơn hàng thời thực|
| - Checkout Đặt món (Dine-in/Takeaway)   | - Xác nhận Thanh toán Demo              |
| - Sinh Mã đơn FCxxxxx & Tra cứu timeline| - Quản lý Danh mục Gian hàng (FoodStall)|
| - Đăng ký Đặt tiệc Đoàn B2B             | - Quản lý Danh mục Món ăn (Dish)        |
| - Sự kiện ẩm thực & Chatbot tư vấn      | - Quản lý Set Menu Combo (MenuSet)      |
+-----------------------------------------+-----------------------------------------+
```

---

## CHƯƠNG 3: ĐẶC TẢ YÊU CẦU CHỨC NĂNG (FUNCTIONAL REQUIREMENTS)

### 3.1 Phân Hệ Khách Hàng Public
- **RF-01 (Khám Phá Gian Hàng):** Cho phép xem danh sách gian hàng, lọc gian hàng theo danh mục ẩm thực (Món Việt, Món Á, Món Âu, Đồ uống...).
- **RF-02 (Xem Menu Gian Hàng):** Xem danh sách toàn bộ món ăn của gian hàng kèm tên, giá, ảnh minh hoạ, mô tả và nút "Thêm vào giỏ".
- **RF-03 (Xem Set Menu Combo):** Xem các gói Set Menu Combo tiết kiệm cho nhóm bạn/gia đình.
- **RF-04 (Quản Lý Giỏ Hàng):** Thêm món vào giỏ, tăng/giảm số lượng, ghi chú món ăn (VD: không hành, ít đường), tính tổng tiền tự động.
- **RF-05 (Đặt Hàng Checkout):** Nhập Tên, SĐT, chọn Ăn tại bàn / Mang về, chọn COD / Demo Paid. Gọi `POST /api/orders`.
- **RF-06 (Sinh Mã Đơn Hàng):** Tự động sinh `orderCode` duy nhất (VD: `FC8921`) và xoá giỏ hàng client sau khi gửi đơn thành công.
- **RF-07 (Tra Cứu Đơn Hàng):** Nhập `orderCode` hoặc SĐT để tra cứu tiến độ đơn qua Timeline 5 bước: Chờ xác nhận -> Đã xác nhận -> Đang chuẩn bị -> Sẵn sàng -> Hoàn tất.
- **RF-08 (Yêu Cầu Tiệc B2B):** Điền thông tin yêu cầu báo giá đặt tiệc đoàn (công ty, trường học) gửi về admin.

### 3.2 Phân Hệ Quản Trị Admin
- **RF-09 (Đăng Nhập Admin):** Đăng nhập bằng Email/Password, nhận JWT Token có thời hạn.
- **RF-10 (Dashboard Tổng Quan):** Xem tổng đơn mới, gian hàng hoạt động, doanh thu giả lập.
- **RF-11 (Quản Lý Đơn Hàng):** Xem danh sách đơn toàn hệ thống, lọc trạng thái, đổi trạng thái chế biến (`PENDING` -> `CONFIRMED` -> `PREPARING` -> `READY` -> `COMPLETED`).
- **RF-12 (Cập Nhật Thanh Toán):** Đánh dấu đơn hàng đã thanh toán demo (`is_paid = true`).
- **RF-13 (Quản Lý Gian Hàng):** Thêm, sửa, ẩn/hiện gian hàng ẩm thực.
- **RF-14 (Quản Lý Món Ăn):** Thêm món ăn mới, chỉnh sửa giá, cập nhật tình trạng hết món (`is_available = false`).

### 3.3 Sơ Đồ Sequence Diagram Chi Tiết (Full Sequence Text Diagrams)

#### Sequence 1: Luồng Đặt Hàng Checkout & Sinh Mã Đơn
```text
Khach Hang             Frontend (Client)             Cart Store (Zustand)           Backend (Spring Boot)        Database (MySQL)
    |                          |                              |                              |                         |
    |--- 1. Chon mon, Click --->|                              |                              |                         |
    |    'Them vao gio'        |--- 2. Update cart state ---->|                              |                         |
    |                          |<-- 3. Sync localStorage -----|                              |                         |
    |                          |                              |                              |                         |
    |--- 4. Vao /checkout ---->|                              |                              |                         |
    |    Nhap Ten, SDT, Ghi chu|                              |                              |                         |
    |    Chon Dine-in & COD    |                              |                              |                         |
    |--- 5. Click 'Dat Hang' ->|                              |                              |                         |
    |                          |--- 6. POST /api/orders (items, customer_info) ------------->|                         |
    |                          |                                                             |--- 7. Validate Payload ->|
    |                          |                                                             |--- 8. Generate orderCode>|
    |                          |                                                             |--- 9. INSERT Order & Items>
    |                          |                                                             |<-- 10. Saved successfully|
    |                          |<-- 11. 200 OK (orderCode: FC8921, status: PENDING) ---------|                         |
    |                          |--- 12. Clear Cart ---------->|                              |                         |
    |<-- 13. Hien thi Thanh ---|                              |                              |                         |
    |    cong & Ma FC8921      |                              |                              |                         |
```

#### Sequence 2: Luồng Tra Cứu & Cập Nhật Trạng Thái Đơn Hàng
```text
Khach Hang             Frontend Tra Cuu               Backend API                   Admin Dashboard              Database (MySQL)
    |                          |                           |                               |                         |
    |--- 1. Nhap FC8921 ------>|                           |                               |                         |
    |--- 2. Click Tra cuu ---->|--- 3. GET /api/orders/FC8921 ----------------------------->|                         |
    |                          |                           |                               |--- 4. SELECT Order ---->|
    |                          |                           |<---------------------------------- 5. Return Order data-|
    |                          |<-- 6. Return Order Status |                               |                         |
    |<-- 7. Hien Timeline -----|    (status: PENDING)      |                               |                         |
    |    (Cho xac nhan)        |                           |                               |                         |
    |                          |                           |                               |                         |
    |                          |                           |<-- 8. Admin click 'Doi Sang --|                         |
    |                          |                           |    PREPARING (Dang lam)'      |                         |
    |                          |                           |--- 9. PATCH /api/admin/orders/FC8921/status ----------->|
    |                          |                           |                               |--- 10. UPDATE status ->|
    |                          |                           |<---------------------------------- 11. Updated in DB ---|
    |                          |<-- 12. Polling/Refresh ---|                               |                         |
    |<-- 13. Timeline sang ----|    status: PREPARING      |                               |                         |
    |    'Dang chuan bi'       |                           |                               |                         |
```

---

## CHƯƠNG 4: THIẾT KẾ CƠ SỞ DỮ LIỆU & ERD

### 4.1 Sơ Đồ Thực Thể ERD
```mermaid
erDiagram
    FoodStall ||--o{ Dish : "chứa món ăn"
    Order ||--|{ OrderItem : "chứa mục hàng"
    Dish ||--o{ OrderItem : "được đặt"

    FoodStall {
        bigint id PK
        string name
        string slug
        string logo_url
        string banner_url
        text description
        string category
        boolean is_active
    }

    Dish {
        bigint id PK
        bigint stall_id FK
        string name
        text description
        decimal price
        string image_url
        boolean is_available
    }

    Order {
        bigint id PK
        string order_code UK
        string customer_name
        string customer_phone
        string order_type
        string payment_method
        string status
        decimal total_amount
        boolean is_paid
    }

    OrderItem {
        bigint id PK
        bigint order_id FK
        bigint item_id
        string item_name
        decimal unit_price
        int quantity
        decimal subtotal
        bigint stall_id FK
    }
```

### 4.2 Chi Tiết Cấu Trúc Bảng Đơn Hàng (`orders` & `order_items`)

#### Bảng `orders`
| Tên Cột (Field) | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả Tiếng Việt |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INC | Mã định danh nội bộ đơn hàng. |
| `order_code` | VARCHAR(30) | UNIQUE, NOT NULL | Mã đơn hàng hiển thị (VD: FC8921). |
| `customer_name` | VARCHAR(100) | NOT NULL | Họ tên khách hàng đặt món. |
| `customer_phone` | VARCHAR(20) | NOT NULL | Số điện thoại nhận món / tra cứu. |
| `note` | TEXT | NULLABLE | Ghi chú chung cho toàn bộ đơn hàng. |
| `order_type` | VARCHAR(20) | NOT NULL | Hình thức: DINE_IN (Ăn tại bàn) hoặc TAKEAWAY (Mang về). |
| `payment_method` | VARCHAR(20) | NOT NULL | Phương thức thanh toán: COD hoặc DEMO_PAID. |
| `status` | VARCHAR(20) | NOT NULL | Trạng thái: PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED. |
| `total_amount` | DECIMAL(12,2) | NOT NULL | Tổng tiền thanh toán của đơn hàng (VND). |
| `is_paid` | BOOLEAN | DEFAULT FALSE | Đánh dấu đã thanh toán (True/False). |
| `created_at` | DATETIME | DEFAULT NOW() | Thời gian khởi tạo đơn hàng. |

#### Bảng `order_items`
| Tên Cột (Field) | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả Tiếng Việt |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INC | Mã định danh mục hàng. |
| `order_id` | BIGINT | FK -> orders(id) | Liên kết với đơn hàng tổng. |
| `item_type` | VARCHAR(20) | NOT NULL | Loại mục hàng: DISH (món lẻ) hoặc SET (combo). |
| `item_id` | BIGINT | NOT NULL | ID của món ăn hoặc set menu. |
| `item_name` | VARCHAR(150) | NOT NULL | Tên món ăn tại thời điểm đặt. |
| `unit_price` | DECIMAL(12,2) | NOT NULL | Đơn giá món ăn tại thời điểm đặt. |
| `quantity` | INT | NOT NULL | Số lượng đặt. |
| `subtotal` | DECIMAL(12,2) | NOT NULL | Thành tiền = unit_price * quantity. |
| `note` | VARCHAR(255) | NULLABLE | Ghi chú riêng khẩu vị món ăn. |
| `stall_id` | BIGINT | FK -> food_stalls | ID gian hàng chế biến món này. |

---

## CHƯƠNG 5: CHI TIẾT INTERFACE REST API SPECIFICATION

### 5.1 Bảng Tổng Hợp Endpoint API
| HTTP Method | Endpoint Path | Auth Required | Mô Tả Chức Năng |
|---|---|---|---|
| `GET` | `/api/food-stalls` | Không (Public) | Lấy danh sách gian hàng ẩm thực active. |
| `GET` | `/api/dishes` | Không (Public) | Lấy danh sách món ăn (hỗ trợ lọc stallId). |
| `GET` | `/api/menu-sets` | Không (Public) | Lấy danh sách gói Set Menu Combo. |
| `POST` | `/api/orders` | Không (Public) | Tạo đơn hàng mới từ giỏ hàng client. |
| `GET` | `/api/orders/{orderCode}` | Không (Public) | Tra cứu đơn hàng theo mã đơn hoặc SĐT. |
| `POST` | `/api/catering-requests` | Không (Public) | Gửi yêu cầu báo giá đặt tiệc B2B. |
| `POST` | `/api/admin/auth/login` | Không (Public) | Đăng nhập Admin, nhận JWT Token. |
| `GET` | `/api/admin/orders` | Có (JWT Token) | Lấy danh sách đơn hàng toàn hệ thống. |
| `PATCH` | `/api/admin/orders/{id}/status` | Có (JWT Token) | Cập nhật trạng thái chế biến đơn. |
| `PATCH` | `/api/admin/orders/{id}/payment` | Có (JWT Token) | Đánh dấu đơn hàng đã thanh toán. |

### 5.2 Chi Tiết API Đặt Hàng (`POST /api/orders`)
- **Request Header:** `Content-Type: application/json`
- **Request Payload JSON:**
```json
{
  "customerName": "Nguyen Van A",
  "customerPhone": "0912345678",
  "note": "Cho nhieu rau, khong hanh cho Pho",
  "orderType": "DINE_IN",
  "paymentMethod": "DEMO_PAID",
  "items": [
    { "itemType": "DISH", "itemId": 1, "quantity": 2, "note": "Khong hanh" },
    { "itemType": "DISH", "itemId": 5, "quantity": 1, "note": "It duong" }
  ]
}
```
- **Response Success (HTTP 200 OK):**
```json
{
  "success": true,
  "message": "Tao don hang thanh cong!",
  "data": {
    "orderCode": "FC8921",
    "customerName": "Nguyen Van A",
    "totalAmount": 165000,
    "status": "PENDING",
    "createdAt": "2026-07-28T07:45:00Z"
  }
}
```

---

## CHƯƠNG 6: YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL REQUIREMENTS)

1. **Hiệu năng (Performance):** Tốc độ phản hồi API `< 150ms`, tải trang SPA `< 1.2s`.
2. **Bảo mật (Security):** Phân hệ admin bắt buộc xác thực JWT Token trong Header `Authorization: Bearer <token>`. Mật khẩu hash mã hoá BCrypt.
3. **Quy tắc Nghiệp vụ strict:** Chỉ dùng thanh toán giả lập COD/Demo Paid (Không dùng cổng thanh toán thật). Khách hàng mua sắm KHÔNG cần tạo/đăng nhập tài khoản.
4. **Giao diện (UI/UX):** Responsive 100% trên thiết bị Mobile, Tablet và Desktop.

---

## CHƯƠNG 7: HƯỚNG DẪN KHỞI CHẠY LOCAL & KIỂM THỬ

1. **Tạo Database MySQL:**
   ```sql
   CREATE DATABASE foodcourt_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. **Khởi Chạy Backend (Spring Boot):**
   ```bash
   cd JikkeiJavaBackend
   ./mvnw spring-boot:run
   ```
3. **Khởi Chạy Frontend (React Vite):**
   ```bash
   cd Jikkei
   npm install
   npm run dev
   ```
4. **Đăng Nhập Admin Test:**
   - URL: `http://localhost:5173/admin`
   - Email: `admin@foodcourt.com` | Password: `admin123`
