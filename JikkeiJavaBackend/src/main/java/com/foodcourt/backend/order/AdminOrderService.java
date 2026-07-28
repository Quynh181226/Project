package com.foodcourt.backend.order;

import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminOrderService {

    private final NamedParameterJdbcTemplate jdbc;

    public AdminOrderService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> listOrders(String statusFilter, int page, int pageSize) {
        int limit = Math.max(pageSize, 1);
        int offset = Math.max((page - 1) * limit, 0);

        String whereSql = "";
        Map<String, Object> params = new HashMap<>();

        if (statusFilter != null && !statusFilter.isBlank() && !"ALL".equalsIgnoreCase(statusFilter)) {
            whereSql = "where order_status = :status";
            params.put("status", statusFilter.toUpperCase());
        }

        Integer totalCount = jdbc.queryForObject("select count(*) from orders " + whereSql, params, Integer.class);
        int total = totalCount != null ? totalCount : 0;
        int totalPages = (int) Math.ceil((double) total / limit);

        params.put("limit", limit);
        params.put("offset", offset);

        List<Map<String, Object>> orderRows = jdbc.queryForList("""
            select id, order_code, customer_name, customer_phone, note, order_type,
                   payment_method, payment_status, order_status, total_amount, created_at, updated_at
            from orders
            """ + whereSql + " order by created_at desc limit :limit offset :offset", params);

        if (orderRows.isEmpty()) {
            return Map.of("items", List.of(), "pagination", Map.of("page", page, "pageSize", limit, "total", total, "totalPages", totalPages));
        }

        List<String> orderIds = orderRows.stream().map(r -> (String) r.get("id")).toList();
        List<Map<String, Object>> itemRows = jdbc.queryForList("""
            select id, order_id, food_stall_id, food_stall_name, item_type, item_id, item_name, unit_price, quantity, subtotal, item_note
            from order_items
            where order_id in (:orderIds)
            """, Map.of("orderIds", orderIds));

        Map<String, List<OrderResponse.OrderItemResponse>> itemsByOrder = new HashMap<>();
        for (Map<String, Object> row : itemRows) {
            String orderId = (String) row.get("order_id");
            OrderResponse.OrderItemResponse item = new OrderResponse.OrderItemResponse(
                (String) row.get("id"),
                (String) row.get("food_stall_id"),
                (String) row.get("food_stall_name"),
                (String) row.get("item_type"),
                (String) row.get("item_id"),
                (String) row.get("item_name"),
                (BigDecimal) row.get("unit_price"),
                ((Number) row.get("quantity")).intValue(),
                (BigDecimal) row.get("subtotal"),
                (String) row.get("item_note")
            );
            itemsByOrder.computeIfAbsent(orderId, k -> new ArrayList<>()).add(item);
        }

        List<OrderResponse> result = new ArrayList<>();
        for (Map<String, Object> row : orderRows) {
            String id = (String) row.get("id");
            result.add(new OrderResponse(
                id,
                (String) row.get("order_code"),
                (String) row.get("customer_name"),
                (String) row.get("customer_phone"),
                (String) row.get("note"),
                (String) row.get("order_type"),
                (String) row.get("payment_method"),
                (String) row.get("payment_status"),
                (String) row.get("order_status"),
                (BigDecimal) row.get("total_amount"),
                toLocalDateTime(row.get("created_at")),
                toLocalDateTime(row.get("updated_at")),
                itemsByOrder.getOrDefault(id, List.of())
            ));
        }

        return Map.of(
            "items", result,
            "pagination", Map.of("page", page, "pageSize", limit, "total", total, "totalPages", totalPages)
        );
    }

    @Transactional
    public void updateOrderStatus(String orderId, String newStatus) {
        String cleanStatus = newStatus.trim().toUpperCase();
        List<String> validStatuses = List.of("PENDING", "CONFIRMED", "PREPARING", "READY", "COMPLETED", "CANCELLED");
        if (!validStatuses.contains(cleanStatus)) {
            throw new IllegalArgumentException("Trạng thái đơn hàng không hợp lệ: " + newStatus);
        }

        int updated = jdbc.update("""
            update orders
            set order_status = :status, updated_at = now()
            where id = :id
            """, Map.of("id", orderId, "status", cleanStatus));

        if (updated != 1) {
            throw new IllegalArgumentException("Không tìm thấy đơn hàng.");
        }
    }

    @Transactional
    public void updatePaymentStatus(String orderId, String paymentStatus) {
        String cleanStatus = paymentStatus.trim().toUpperCase();
        if (!List.of("PAID", "UNPAID").contains(cleanStatus)) {
            throw new IllegalArgumentException("Trạng thái thanh toán không hợp lệ.");
        }

        int updated = jdbc.update("""
            update orders
            set payment_status = :status, updated_at = now()
            where id = :id
            """, Map.of("id", orderId, "status", cleanStatus));

        if (updated != 1) {
            throw new IllegalArgumentException("Không tìm thấy đơn hàng.");
        }
    }

    private LocalDateTime toLocalDateTime(Object value) {
        if (value instanceof LocalDateTime ldt) return ldt;
        if (value instanceof java.sql.Timestamp ts) return ts.toLocalDateTime();
        return LocalDateTime.now();
    }
}
