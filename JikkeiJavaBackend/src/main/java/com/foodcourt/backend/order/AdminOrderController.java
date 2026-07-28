package com.foodcourt.backend.order;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {

    private final AdminOrderService adminOrderService;

    public AdminOrderController(AdminOrderService adminOrderService) {
        this.adminOrderService = adminOrderService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> listOrders(
        @RequestParam(required = false, defaultValue = "ALL") String status,
        @RequestParam(required = false, defaultValue = "1") int page,
        @RequestParam(required = false, defaultValue = "10") int pageSize
    ) {
        Map<String, Object> data = adminOrderService.listOrders(status, page, pageSize);
        return ResponseEntity.ok(Map.of("ok", true, "data", data));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(
        @PathVariable String id,
        @RequestBody Map<String, String> body
    ) {
        String status = body.get("status");
        adminOrderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(Map.of("ok", true, "message", "Đã cập nhật trạng thái đơn hàng thành công."));
    }

    @PatchMapping({"/{id}/payment", "/{id}/payment-status"})
    public ResponseEntity<Map<String, Object>> updatePaymentStatus(
        @PathVariable String id,
        @RequestBody Map<String, String> body
    ) {
        String status = body != null && body.containsKey("paymentStatus") ? body.get("paymentStatus") : "PAID";
        adminOrderService.updatePaymentStatus(id, status);
        return ResponseEntity.ok(Map.of("ok", true, "message", "Đã cập nhật trạng thái thanh toán (demo)."));
    }
}
