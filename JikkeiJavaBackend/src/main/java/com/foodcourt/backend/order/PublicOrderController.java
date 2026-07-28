package com.foodcourt.backend.order;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping({"/api/public/orders", "/api/orders"})
public class PublicOrderController {

    private final PublicOrderService orderService;

    public PublicOrderController(PublicOrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        OrderResponse order = orderService.createOrder(request);
        return ResponseEntity.ok(Map.of("ok", true, "data", order));
    }

    @GetMapping("/{code}")
    public ResponseEntity<Map<String, Object>> getOrderByCode(@PathVariable String code) {
        OrderResponse order = orderService.findByCode(code);
        return ResponseEntity.ok(Map.of("ok", true, "data", order));
    }

    @PostMapping("/track")
    public ResponseEntity<Map<String, Object>> trackOrders(@RequestBody Map<String, String> body) {
        String keyword = body.getOrDefault("keyword", body.get("phone"));
        List<OrderResponse> orders = orderService.trackOrders(keyword);
        return ResponseEntity.ok(Map.of("ok", true, "data", orders));
    }
}
