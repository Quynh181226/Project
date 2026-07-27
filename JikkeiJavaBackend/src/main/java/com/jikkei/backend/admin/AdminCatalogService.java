package com.jikkei.backend.admin;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminCatalogService {

    private final NamedParameterJdbcTemplate jdbc;

    public AdminCatalogService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> tickets() {
        return jdbc.queryForList("select id, name, description, price_amount, currency, conditions, booking_url, sort_order, status from ticket_products order by sort_order asc", Map.of());
    }

    @Transactional
    public UUID createTicket(AdminCatalogRequest.Ticket request) {
        return jdbc.queryForObject("""
            insert into ticket_products (name, description, price_amount, currency, conditions, booking_url, sort_order, status)
            values (:name, :description, :priceAmount, :currency, :conditions, :bookingUrl, :sortOrder, :status)
            returning id
            """, ticketParameters(request), UUID.class);
    }

    @Transactional
    public void updateTicket(UUID id, AdminCatalogRequest.Ticket request) {
        int changed = jdbc.update("""
            update ticket_products set name = :name, description = :description, price_amount = :priceAmount,
            currency = :currency, conditions = :conditions, booking_url = :bookingUrl, sort_order = :sortOrder, status = :status
            where id = :id
            """, ticketParameters(request).addValue("id", id));
        requireOne(changed, "Khong tim thay ve.");
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> faqs() {
        return jdbc.queryForList("select id, question, answer, category, sort_order, status from faq_items order by sort_order asc", Map.of());
    }

    @Transactional
    public UUID createFaq(AdminCatalogRequest.Faq request) {
        return jdbc.queryForObject("""
            insert into faq_items (question, answer, category, sort_order, status)
            values (:question, :answer, :category, :sortOrder, :status) returning id
            """, faqParameters(request), UUID.class);
    }

    @Transactional
    public void updateFaq(UUID id, AdminCatalogRequest.Faq request) {
        int changed = jdbc.update("""
            update faq_items set question = :question, answer = :answer, category = :category,
            sort_order = :sortOrder, status = :status where id = :id
            """, faqParameters(request).addValue("id", id));
        requireOne(changed, "Khong tim thay FAQ.");
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> events() {
        return jdbc.queryForList("select id, title, slug, summary, body, cover_asset_id, event_start_at, event_end_at, promotion_label, sample_image_url, status, published_at from event_posts order by published_at desc nulls last", Map.of());
    }

    @Transactional
    public UUID createEvent(AdminCatalogRequest.Event request) {
        return jdbc.queryForObject("""
            insert into event_posts (title, slug, summary, body, cover_asset_id, event_start_at, event_end_at, promotion_label, sample_image_url, status, published_at)
            values (:title, :slug, :summary, :body, :coverAssetId, :eventStartAt, :eventEndAt, :promotionLabel, :sampleImageUrl, :status, :publishedAt)
            returning id
            """, eventParameters(request, true), UUID.class);
    }

    @Transactional
    public void updateEvent(UUID id, AdminCatalogRequest.Event request) {
        int changed = jdbc.update("""
            update event_posts set title = :title, slug = :slug, summary = :summary, body = :body, cover_asset_id = :coverAssetId,
            event_start_at = :eventStartAt, event_end_at = :eventEndAt, promotion_label = :promotionLabel,
            sample_image_url = :sampleImageUrl, status = :status, published_at = :publishedAt where id = :id
            """, eventParameters(request, false).addValue("id", id));
        requireOne(changed, "Khong tim thay su kien.");
    }

    private MapSqlParameterSource ticketParameters(AdminCatalogRequest.Ticket request) {
        return new MapSqlParameterSource()
            .addValue("name", required(request.name()))
            .addValue("description", optional(request.description()))
            .addValue("priceAmount", request.priceAmount())
            .addValue("currency", defaultValue(request.currency(), "VND"))
            .addValue("conditions", optional(request.conditions()))
            .addValue("bookingUrl", optional(request.bookingUrl()))
            .addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource faqParameters(AdminCatalogRequest.Faq request) {
        return new MapSqlParameterSource()
            .addValue("question", required(request.question())).addValue("answer", required(request.answer()))
            .addValue("category", optional(request.category())).addValue("sortOrder", request.sortOrder() == null ? 0 : request.sortOrder())
            .addValue("status", contentStatus(request.status()));
    }

    private MapSqlParameterSource eventParameters(AdminCatalogRequest.Event request, boolean creating) {
        return new MapSqlParameterSource()
            .addValue("title", required(request.title())).addValue("slug", required(request.slug()))
            .addValue("summary", optional(request.summary())).addValue("body", optional(request.body()))
            .addValue("coverAssetId", request.coverAssetId()).addValue("eventStartAt", request.eventStartAt())
            .addValue("eventEndAt", request.eventEndAt()).addValue("promotionLabel", optional(request.promotionLabel()))
            .addValue("sampleImageUrl", optional(request.sampleImageUrl())).addValue("status", contentStatus(request.status()))
            .addValue("publishedAt", request.publishedAt() == null && creating ? OffsetDateTime.now() : request.publishedAt());
    }

    private void requireOne(int changed, String message) {
        if (changed != 1) throw new IllegalArgumentException(message);
    }
    private String required(String value) { return value.trim(); }
    private String optional(String value) { return value == null || value.isBlank() ? null : value.trim(); }
    private String defaultValue(String value, String fallback) { String clean = optional(value); return clean == null ? fallback : clean; }
    private String contentStatus(String value) {
        String status = defaultValue(value, "published");
        if (!List.of("draft", "published", "archived").contains(status)) throw new IllegalArgumentException("Trang thai noi dung khong hop le.");
        return status;
    }
}
