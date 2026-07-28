package com.foodcourt.backend.admin;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminCatalogService {

    private final NamedParameterJdbcTemplate jdbc;

    public AdminCatalogService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // --- FOOD STALLS ---
    @Transactional(readOnly = true)
    public List<Map<String, Object>> foodStalls() {
        return jdbc.queryForList("""
            select s.id, s.category_id, c.name as category_name, s.name, s.slug, s.summary, s.description,
                   s.cuisine_type, s.location_label, s.opening_hours, s.is_featured, s.sort_order, s.sample_image_url, s.status
            from food_stalls s
            left join food_stall_categories c on c.id = s.category_id
            order by s.sort_order asc
            """, Map.of());
    }

    @Transactional
    public String createFoodStall(AdminCatalogRequest.FoodStall request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into food_stalls (id, category_id, name, slug, summary, description, cuisine_type, location_label, opening_hours, is_featured, sort_order, sample_image_url, status)
            values (:id, :categoryId, :name, :slug, :summary, :description, :cuisineType, :locationLabel, :openingHours, :isFeatured, :sortOrder, :sampleImageUrl, :status)
            """, foodStallParams(request).addValue("id", id));
        return id;
    }

    @Transactional
    public void updateFoodStall(String id, AdminCatalogRequest.FoodStall request) {
        int changed = jdbc.update("""
            update food_stalls set category_id = :categoryId, name = :name, slug = :slug, summary = :summary, description = :description,
            cuisine_type = :cuisineType, location_label = :locationLabel, opening_hours = :openingHours, is_featured = :isFeatured,
            sort_order = :sortOrder, sample_image_url = :sampleImageUrl, status = :status
            where id = :id
            """, foodStallParams(request).addValue("id", id));
        requireOne(changed, "Không tìm thấy gian hàng.");
    }

    // --- DISHES ---
    @Transactional(readOnly = true)
    public List<Map<String, Object>> dishes(String foodStallId) {
        String whereClause = foodStallId != null && !foodStallId.isBlank() ? "where d.food_stall_id = :stallId " : "";
        Map<String, Object> params = foodStallId != null && !foodStallId.isBlank() ? Map.of("stallId", foodStallId) : Map.of();
        return jdbc.queryForList("""
            select d.id, d.food_stall_id, s.name as food_stall_name, d.name, d.slug, d.description, d.price_amount, d.currency,
                   d.category_name, d.sample_image_url, d.is_available, d.is_featured, d.sort_order, d.status
            from dishes d
            left join food_stalls s on s.id = d.food_stall_id
            """ + whereClause + "order by d.sort_order asc", params);
    }

    @Transactional
    public String createDish(AdminCatalogRequest.Dish request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into dishes (id, food_stall_id, name, slug, description, price_amount, currency, category_name, sample_image_url, is_available, is_featured, sort_order, status)
            values (:id, :foodStallId, :name, :slug, :description, :priceAmount, :currency, :categoryName, :sampleImageUrl, :isAvailable, :isFeatured, :sortOrder, :status)
            """, dishParams(request).addValue("id", id));
        return id;
    }

    @Transactional
    public void updateDish(String id, AdminCatalogRequest.Dish request) {
        int changed = jdbc.update("""
            update dishes set food_stall_id = :foodStallId, name = :name, slug = :slug, description = :description,
            price_amount = :priceAmount, currency = :currency, category_name = :categoryName, sample_image_url = :sampleImageUrl,
            is_available = :isAvailable, is_featured = :isFeatured, sort_order = :sortOrder, status = :status
            where id = :id
            """, dishParams(request).addValue("id", id));
        requireOne(changed, "Không tìm thấy món ăn.");
    }

    // --- MENU SETS ---
    @Transactional(readOnly = true)
    public List<Map<String, Object>> menuSets() {
        return jdbc.queryForList("select id, name, description, price_amount, currency, conditions, sample_image_url, sort_order, status from menu_sets order by sort_order asc", Map.of());
    }

    @Transactional
    public String createMenuSet(AdminCatalogRequest.MenuSet request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into menu_sets (id, name, description, price_amount, currency, conditions, sample_image_url, sort_order, status)
            values (:id, :name, :description, :priceAmount, :currency, :conditions, :sampleImageUrl, :sortOrder, :status)
            """, menuSetParams(request).addValue("id", id));
        return id;
    }

    @Transactional
    public void updateMenuSet(String id, AdminCatalogRequest.MenuSet request) {
        int changed = jdbc.update("""
            update menu_sets set name = :name, description = :description, price_amount = :priceAmount,
            currency = :currency, conditions = :conditions, sample_image_url = :sampleImageUrl, sort_order = :sortOrder, status = :status
            where id = :id
            """, menuSetParams(request).addValue("id", id));
        requireOne(changed, "Không tìm thấy set menu.");
    }

    // --- FAQS ---
    @Transactional(readOnly = true)
    public List<Map<String, Object>> faqs() {
        return jdbc.queryForList("select id, question, answer, category, sort_order, status from faq_items order by sort_order asc", Map.of());
    }

    @Transactional
    public String createFaq(AdminCatalogRequest.Faq request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into faq_items (id, question, answer, category, sort_order, status)
            values (:id, :question, :answer, :category, :sortOrder, :status)
            """, faqParams(request).addValue("id", id));
        return id;
    }

    @Transactional
    public void updateFaq(String id, AdminCatalogRequest.Faq request) {
        int changed = jdbc.update("""
            update faq_items set question = :question, answer = :answer, category = :category, sort_order = :sortOrder, status = :status
            where id = :id
            """, faqParams(request).addValue("id", id));
        requireOne(changed, "Không tìm thấy FAQ.");
    }

    // --- EVENTS ---
    @Transactional(readOnly = true)
    public List<Map<String, Object>> events() {
        return jdbc.queryForList("select id, title, slug, summary, body, event_start_at, event_end_at, promotion_label, sample_image_url, status, published_at from food_events order by published_at desc", Map.of());
    }

    @Transactional
    public String createEvent(AdminCatalogRequest.Event request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into food_events (id, title, slug, summary, body, event_start_at, event_end_at, promotion_label, sample_image_url, status, published_at)
            values (:id, :title, :slug, :summary, :body, :eventStartAt, :eventEndAt, :promotionLabel, :sampleImageUrl, :status, :publishedAt)
            """, eventParams(request, true).addValue("id", id));
        return id;
    }

    @Transactional
    public void updateEvent(String id, AdminCatalogRequest.Event request) {
        int changed = jdbc.update("""
            update food_events set title = :title, slug = :slug, summary = :summary, body = :body,
            event_start_at = :eventStartAt, event_end_at = :eventEndAt, promotion_label = :promotionLabel,
            sample_image_url = :sampleImageUrl, status = :status, published_at = :publishedAt where id = :id
            """, eventParams(request, false).addValue("id", id));
        requireOne(changed, "Không tìm thấy sự kiện.");
    }

    private MapSqlParameterSource foodStallParams(AdminCatalogRequest.FoodStall request) {
        return new MapSqlParameterSource()
            .addValue("categoryId", optional(request.categoryId()))
            .addValue("name", required(request.name()))
            .addValue("slug", required(request.slug()))
            .addValue("summary", optional(request.summary()))
            .addValue("description", optional(request.description()))
            .addValue("cuisineType", optional(request.cuisineType()))
            .addValue("locationLabel", optional(request.locationLabel()))
            .addValue("openingHours", optional(request.openingHours()))
            .addValue("isFeatured", Boolean.TRUE.equals(request.isFeatured()) ? 1 : 0)
            .addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("sampleImageUrl", optional(request.sampleImageUrl()))
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource dishParams(AdminCatalogRequest.Dish request) {
        return new MapSqlParameterSource()
            .addValue("foodStallId", required(request.foodStallId()))
            .addValue("name", required(request.name()))
            .addValue("slug", optional(request.slug()))
            .addValue("description", optional(request.description()))
            .addValue("priceAmount", request.priceAmount())
            .addValue("currency", defaultValue(request.currency(), "VND"))
            .addValue("categoryName", optional(request.categoryName()))
            .addValue("sampleImageUrl", optional(request.sampleImageUrl()))
            .addValue("isAvailable", request.isAvailable() == null || request.isAvailable() ? 1 : 0)
            .addValue("isFeatured", Boolean.TRUE.equals(request.isFeatured()) ? 1 : 0)
            .addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource menuSetParams(AdminCatalogRequest.MenuSet request) {
        return new MapSqlParameterSource()
            .addValue("name", required(request.name()))
            .addValue("description", optional(request.description()))
            .addValue("priceAmount", request.priceAmount())
            .addValue("currency", defaultValue(request.currency(), "VND"))
            .addValue("conditions", optional(request.conditions()))
            .addValue("sampleImageUrl", optional(request.sampleImageUrl()))
            .addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource faqParams(AdminCatalogRequest.Faq request) {
        return new MapSqlParameterSource()
            .addValue("question", required(request.question()))
            .addValue("answer", required(request.answer()))
            .addValue("category", optional(request.category()))
            .addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource eventParams(AdminCatalogRequest.Event request, boolean creating) {
        return new MapSqlParameterSource()
            .addValue("title", required(request.title()))
            .addValue("slug", required(request.slug()))
            .addValue("summary", optional(request.summary()))
            .addValue("body", optional(request.body()))
            .addValue("eventStartAt", request.eventStartAt())
            .addValue("eventEndAt", request.eventEndAt())
            .addValue("promotionLabel", optional(request.promotionLabel()))
            .addValue("sampleImageUrl", optional(request.sampleImageUrl()))
            .addValue("status", contentStatus(request.status()))
            .addValue("publishedAt", request.publishedAt() == null && creating ? LocalDateTime.now() : request.publishedAt());
    }

    private void requireOne(int changed, String message) {
        if (changed != 1) throw new IllegalArgumentException(message);
    }
    private String required(String value) { return value.trim(); }
    private String optional(String value) { return value == null || value.isBlank() ? null : value.trim(); }
    private String defaultValue(String value, String fallback) { String clean = optional(value); return clean == null ? fallback : clean; }
    private String contentStatus(String value) {
        String status = defaultValue(value, "published");
        if (!List.of("draft", "published", "archived").contains(status)) throw new IllegalArgumentException("Trạng thái nội dung không hợp lệ.");
        return status;
    }
}
