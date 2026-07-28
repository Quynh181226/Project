package com.foodcourt.backend.publicapi;

import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class PublicContentService {

    private final NamedParameterJdbcTemplate jdbc;

    public PublicContentService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public Map<String, Object> home() {
        List<Map<String, Object>> stalls = foodStalls();
        List<Map<String, Object>> menuSets = menuSets();
        List<Map<String, Object>> events = events();

        Map<String, Object> data = new LinkedHashMap<>();
        data.put("heroBanner", heroBanner());
        data.put("featuredFoodStalls", stalls.stream()
            .filter(item -> Boolean.TRUE.equals(item.get("is_featured")) || Integer.valueOf(1).equals(item.get("is_featured")))
            .limit(6)
            .toList());
        data.put("featuredExperiences", stalls.stream().limit(6).toList()); // Fallback backward compatibility
        data.put("menuSets", menuSets.stream().limit(4).toList());
        data.put("ticketProducts", menuSets.stream().limit(4).toList());
        data.put("latestEvents", events.stream().limit(3).toList());
        return data;
    }

    public Map<String, Object> foodStallPage() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("categories", query("""
            select id, name, slug, description, sort_order
            from food_stall_categories
            where status = 'published'
            order by sort_order asc
            """));
        data.put("foodStalls", foodStalls());
        data.put("experiences", foodStalls()); // Backward compatibility
        return data;
    }

    public Map<String, Object> foodStallDetail(String slug) {
        List<Map<String, Object>> stalls = query("""
            select s.id, s.name, s.slug, s.summary, s.description, s.cuisine_type, s.location_label,
                   s.opening_hours, s.is_featured, s.sort_order, s.sample_image_url,
                   c.name as category_name, c.slug as category_slug
            from food_stalls s
            left join food_stall_categories c on c.id = s.category_id
            where s.slug = :slug and s.status = 'published'
            """, Map.of("slug", slug));

        if (stalls.isEmpty()) {
            return Map.of();
        }

        Map<String, Object> stall = new LinkedHashMap<>(stalls.get(0));
        String stallId = (String) stall.get("id");

        List<Map<String, Object>> dishes = query("""
            select id, food_stall_id, name, slug, description, price_amount, currency, category_name, sample_image_url, is_available, is_featured, sort_order
            from dishes
            where food_stall_id = :stallId and status = 'published'
            order by sort_order asc
            """, Map.of("stallId", stallId));

        stall.put("dishes", dishes);
        return stall;
    }

    public List<Map<String, Object>> menuSets() {
        return query("""
            select id, name, description, price_amount, currency, conditions, sample_image_url, sort_order
            from menu_sets
            where status = 'published'
            order by sort_order asc
            """);
    }

    public List<Map<String, Object>> events() {
        return query("""
            select id, title, slug, summary, body, event_start_at, event_end_at, promotion_label,
                   sample_image_url, published_at
            from food_events
            where status = 'published'
            order by published_at desc
            """);
    }

    public List<Map<String, Object>> faqs() {
        return query("""
            select id, question, answer, category, sort_order
            from faq_items
            where status = 'published'
            order by sort_order asc
            """);
    }

    public List<Map<String, Object>> jobs() {
        return query("""
            select id, title, slug, department, location, employment_type, description, requirements,
                   benefits, published_at
            from job_posts
            where status = 'published'
            order by published_at desc
            """);
    }

    private Map<String, Object> heroBanner() {
        List<Map<String, Object>> banners = query("""
            select id, title, subtitle, cta_label, cta_url, sample_image_url
            from banners
            where status = 'published'
              and placement = 'home_hero'
            order by sort_order asc
            limit 1
            """);
        return banners.isEmpty() ? null : banners.get(0);
    }

    public List<Map<String, Object>> foodStalls() {
        return query("""
            select s.id, s.name, s.slug, s.summary, s.description, s.cuisine_type, s.location_label,
                   s.opening_hours, s.is_featured, s.sort_order, s.sample_image_url,
                   c.slug as category_slug
            from food_stalls s
            left join food_stall_categories c on c.id = s.category_id
            where s.status = 'published'
            order by s.sort_order asc
            """);
    }

    private List<Map<String, Object>> query(String sql) {
        return jdbc.queryForList(sql, Map.of());
    }

    private List<Map<String, Object>> query(String sql, Map<String, Object> params) {
        return jdbc.queryForList(sql, params);
    }
}
