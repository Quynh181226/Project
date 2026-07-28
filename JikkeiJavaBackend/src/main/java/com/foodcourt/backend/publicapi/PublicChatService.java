package com.foodcourt.backend.publicapi;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PublicChatService {

    public String chat(String userMessage, List<PublicChatRequest.ChatMessage> history) {
        String lower = userMessage.toLowerCase();
        if (lower.contains("giờ") || lower.contains("mở cửa")) {
            return "FoodCourt mở cửa phục vụ từ 08:00 đến 22:30 tất cả các ngày trong tuần, kể cả ngày Lễ và Tết.";
        }
        if (lower.contains("địa chỉ") || lower.contains("ở đâu") || lower.contains("vị trí")) {
            return "FoodCourt tọa lạc tại vị trí trung tâm sầm uất với 2 tầng ẩm thực rộng rãi (Tầng 1 - Quầy Việt & Đồ uống, Tầng 2 - Quầy Hàn & Nhật).";
        }
        if (lower.contains("đặt món") || lower.contains("menu") || lower.contains("giá")) {
            return "Bạn có thể duyệt qua danh sách các quầy ẩm thực trên website, xem chi tiết menu món ăn của từng gian hàng và đặt hàng trực tiếp ngay tại trang Giỏ hàng.";
        }
        if (lower.contains("thanh toán")) {
            return "FoodCourt hỗ trợ hình thức Thanh toán khi nhận hàng (COD) và Thanh toán trực tiếp mô phỏng demo trên website.";
        }
        if (lower.contains("tiệc") || lower.contains("đoàn") || lower.contains("catering")) {
            return "Vui lòng truy cập trang 'Đặt Tiệc B2B' trên website để điền form yêu cầu báo giá cho đoàn đông người.";
        }
        return "Cảm ơn bạn đã liên hệ FoodCourt trợ lý ảo! Bạn có thể đặt món trực tiếp trên website hoặc gửi form liên hệ nếu cần hỗ trợ thêm.";
    }
}
