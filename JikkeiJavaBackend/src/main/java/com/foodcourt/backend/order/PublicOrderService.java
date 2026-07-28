package com.foodcourt.backend.order;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class PublicOrderService {

    private static final SecureRandom RANDOM = new SecureRandom();
    private final NamedParameterJdbcTemplate jdbc;

    public PublicOrderService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {
        if (request.items() == null || request.items().isEmpty()) {
            throw new IllegalArgumentException("Giỏ hàng không được để trống.");
        }

        String orderId = UUID.randomUUID().toString();
        String orderCode = generateOrderCode();

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderResponse.OrderItemResponse> itemResponses = new ArrayList<>();

        for (CreateOrderRequest.OrderItemRequest item : request.items()) {
            if (item.quantity() <= 0) {
                throw new IllegalArgumentException("Số lượng món ăn phải lớn hơn 0.");
            }

            String itemId = item.itemId();
            String itemType = item.itemType() != null ? item.itemType().toUpperCase() : "DISH";

            // STRICT SECURITY: Always fetch actual unit price from DB to prevent client price tampering
            BigDecimal unitPrice = fetchItemPriceFromDb(itemId, itemType);
            if (unitPrice == null) {
                throw new IllegalArgumentException("Không tìm thấy sản phẩm có ID: " + itemId);
            }

            int quantity = item.quantity();
            BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(quantity));
            totalAmount = totalAmount.add(subtotal);

            String orderItemId = UUID.randomUUID().toString();

            jdbc.update("""
                insert into order_items (id, order_id, food_stall_id, food_stall_name, item_type, item_id, item_name, unit_price, quantity, subtotal, item_note)
                values (:id, :orderId, :foodStallId, :foodStallName, :itemType, :itemId, :itemName, :unitPrice, :quantity, :subtotal, :itemNote)
                """, new MapSqlParameterSource()
                .addValue("id", orderItemId)
                .addValue("orderId", orderId)
                .addValue("foodStallId", item.foodStallId())
                .addValue("foodStallName", item.foodStallName() != null ? item.foodStallName() : "FoodCourt Stall")
                .addValue("itemType", itemType)
                .addValue("itemId", itemId)
                .addValue("itemName", item.itemName())
                .addValue("unitPrice", unitPrice)
                .addValue("quantity", quantity)
                .addValue("subtotal", subtotal)
                .addValue("itemNote", item.itemNote()));

            itemResponses.add(new OrderResponse.OrderItemResponse(
                orderItemId,
                item.foodStallId(),
                item.foodStallName(),
                itemType,
                itemId,
                item.itemName(),
                unitPrice,
                quantity,
                subtotal,
                item.itemNote()
            ));
        }

        String paymentMethod = request.paymentMethod() != null ? request.paymentMethod().toUpperCase() : "COD";
        String paymentStatus = "DEMO_PAID".equalsIgnoreCase(paymentMethod) ? "PAID" : "UNPAID";
        String orderType = request.orderType() != null ? request.orderType().toUpperCase() : "DINE_IN";
        LocalDateTime now = LocalDateTime.now();

        jdbc.update("""
            insert into orders (id, order_code, customer_name, customer_phone, note, order_type, payment_method, payment_status, order_status, total_amount, created_at, updated_at)
            values (:id, :orderCode, :customerName, :customerPhone, :note, :orderType, :paymentMethod, :paymentStatus, 'PENDING', :totalAmount, :now, :now)
            """, new MapSqlParameterSource()
            .addValue("id", orderId)
            .addValue("orderCode", orderCode)
            .addValue("customerName", request.customerName().trim())
            .addValue("customerPhone", request.customerPhone().trim())
            .addValue("note", request.note())
            .addValue("orderType", orderType)
            .addValue("paymentMethod", paymentMethod)
            .addValue("paymentStatus", paymentStatus)
            .addValue("totalAmount", totalAmount)
            .addValue("now", now));

        return new OrderResponse(
            orderId,
            orderCode,
            request.customerName().trim(),
            request.customerPhone().trim(),
            request.note(),
            orderType,
            paymentMethod,
            paymentStatus,
            "PENDING",
            totalAmount,
            now,
            now,
            itemResponses
        );
    }

    @Transactional(readOnly = true)
    public OrderResponse findByCode(String orderCode) {
        List<OrderResponse> orders = queryOrders("where lower(o.order_code) = lower(:code)", Map.of("code", orderCode.trim()));
        if (orders.isEmpty()) {
            throw new IllegalArgumentException("Không tìm thấy đơn hàng có mã: " + orderCode);
        }
        return orders.get(0);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> trackOrders(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return List.of();
        }
        String clean = keyword.trim();
        return queryOrders("where lower(o.order_code) = lower(:kw) or o.customer_phone = :kw order by o.created_at desc limit 20", Map.of("kw", clean));
    }

    private List<OrderResponse> queryOrders(String whereClause, Map<String, Object> params) {
        List<Map<String, Object>> orderRows = jdbc.queryForList("""
            select o.id, o.order_code, o.customer_name, o.customer_phone, o.note, o.order_type,
                   o.payment_method, o.payment_status, o.order_status, o.total_amount, o.created_at, o.updated_at
            from orders o
            """ + whereClause, params);

        if (orderRows.isEmpty()) {
            return List.of();
        }

        List<String> orderIds = orderRows.stream().map(r -> (String) r.get("id")).toList();
        List<Map<String, Object>> itemRows = jdbc.queryForList("""
            select id, order_id, food_stall_id, food_stall_name, item_type, item_id, item_name, unit_price, quantity, subtotal, item_note
            from order_items
            where order_id in (:orderIds)
            """, Map.of("orderIds", orderIds));

        Map<String, List<OrderResponse.OrderItemResponse>> itemsByOrder = new java.util.HashMap<>();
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
        return result;
    }

    private BigDecimal fetchItemPriceFromDb(String itemId, String itemType) {
        try {
            if ("MENU_SET".equalsIgnoreCase(itemType)) {
                return jdbc.queryForObject("select price_amount from menu_sets where id = :id", Map.of("id", itemId), BigDecimal.class);
            } else {
                return jdbc.queryForObject("select price_amount from dishes where id = :id", Map.of("id", itemId), BigDecimal.class);
            }
        } catch (Exception e) {
            return null;
        }
    }

    private String generateOrderCode() {
        String datePrefix = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyMM"));
        int randNum = 1000 + RANDOM.nextInt(9000);
        return "FC" + datePrefix + "-" + randNum;
    }

    private LocalDateTime toLocalDateTime(Object value) {
        if (value instanceof LocalDateTime ldt) return ldt;
        if (value instanceof java.sql.Timestamp ts) return ts.toLocalDateTime();
        return LocalDateTime.now();
    }
}
