# Hướng Dẫn Dành Cho AI Agent — Dự Án FoodCourt

Tài liệu này chứa các quy tắc behavioral guidelines và dự án dành cho AI agent khi làm việc trong repository này.

---

## 1. Thông Tin Dự Án & Tech Stack

- **Tên dự án:** FoodCourt — Website đặt món và quản lý gian hàng ẩm thực theo mô hình food court.
- **Frontend (`Jikkei/`):** React 18 + TypeScript + Vite + Tailwind CSS v4 + Zustand.
- **Backend (`JikkeiJavaBackend/`):** Java 17 + Spring Boot 3 + Spring Data JPA + MySQL (`foodcourt_db`).
- **Quy ước tên gọi:**
  - Package Java: `com.foodcourt.*`
  - Database name: `foodcourt_db`
  - Pre-fix hằng số/biến: `FOODCOURT_*`
  - Thương hiệu hiển thị UI: `FoodCourt`

---

## 2. Những Điều KHÔNG Được Làm (Strict Constraints)

1. **KHÔNG thêm cổng thanh toán thật:** Không tích hợp VNPay, Momo, ZaloPay, Stripe hay PayPal. Chỉ sử dụng luồng thanh toán giả lập COD hoặc Demo Paid.
2. **KHÔNG thêm tài khoản / Đăng ký đăng nhập cho Khách hàng:** Khách hàng public đặt món không cần tài khoản. Chỉ có màn hình đăng nhập `/admin` dành cho Quản trị viên.
3. **KHÔNG tự ý thay đổi kiến trúc hệ thống:** Không chuyển sang GraphQL, Microservices hay đổi framework ngoài React TS Vite + Java Spring Boot MySQL.
4. **KHÔNG viết script deploy tự động lên cloud:** Không tạo cấu hình Serverless/Netlify/Vercel hay Cloud Deploy. Dự án phục vụ chạy local.
5. **KHÔNG tự ý sửa code không liên quan:** Chỉ thực hiện sửa đổi surgical changes theo đúng yêu cầu người dùng, giữ nguyên các style và logic đang hoạt động ổn định.

---

## 3. Nguyên Tắc Làm Việc (Behavioral Guidelines)

### Think Before Coding
- Xử lý các giả định một cách rõ ràng.
- Đề xuất giải pháp đơn giản nhất trước khi viết code phức tạp.

### Simplicity First
- Tối thiểu hoá số lượng dòng code. Không viết code speculate tính năng chưa yêu cầu.

### Surgical Changes
- Chỉ thay đổi những file thực sự liên quan. Match coding style hiện tại.

### Goal-Driven Execution
- Xác định tiêu chí thành công rõ ràng. Luôn chạy kiểm thử (`npm run build`, `mvn clean compile`) để xác nhận không vỡ build trước khi báo hoàn thành.
