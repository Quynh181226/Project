package com.foodcourt.backend.order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
    String id,
    String orderCode,
    String customerName,
    String customerPhone,
    String note,
    String orderType,
    String paymentMethod,
    String paymentStatus,
    String orderStatus,
    BigDecimal totalAmount,
    LocalDateTime createdAt,
    LocalDateTime updatedAt,
    List<OrderItemResponse> items
) {
    public record OrderItemResponse(
        String id,
        String foodStallId,
        String foodStallName,
        String itemType,
        String itemId,
        String itemName,
        BigDecimal unitPrice,
        int quantity,
        BigDecimal subtotal,
        String itemNote
    ) {}
}
