package com.foodcourt.backend.order;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.math.BigDecimal;
import java.util.List;

public record CreateOrderRequest(
    @NotBlank String customerName,
    @NotBlank String customerPhone,
    String note,
    String orderType, // DINE_IN, TAKEAWAY
    String paymentMethod, // COD, DEMO_PAID
    @NotEmpty List<OrderItemRequest> items
) {
    public record OrderItemRequest(
        String foodStallId,
        String foodStallName,
        String itemType, // DISH, MENU_SET
        @NotBlank String itemId,
        @NotBlank String itemName,
        BigDecimal unitPrice,
        int quantity,
        String itemNote
    ) {}
}
