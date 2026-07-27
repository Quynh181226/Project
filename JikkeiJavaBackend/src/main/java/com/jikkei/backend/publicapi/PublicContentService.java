package com.jikkei.backend.publicapi;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
public class PublicContentService {

    private final NamedParameterJdbcTemplate jdbc;

    public PublicContentService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public Map<String, Object> home() {
        List<Map<String, Object>> experiences = experiences();
        List<Map<String, Object>> tickets = tickets();
        List<Map<String, Object>> events = events();

        Map<String, Object> data = new LinkedHashMap<>();
        data.put("heroBanner", heroBanner());
        data.put("featuredExperiences", experiences.stream()
            .filter(item -> Boolean.TRUE.equals(item.get("is_featured")))
            .limit(3)
            .toList());
        data.put("ticketProducts", tickets.stream().limit(3).toList());
        data.put("latestEvents", events.stream().limit(3).toList());
        return data;
    }

    public Map<String, Object> experiencePage() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("categories", query("""
            select id, name, slug, description, sort_order
            from experience_categories
            where status = 'published'
            order by sort_order asc
            """));
        data.put("experiences", experiences());
        return data;
    }

    public List<Map<String, Object>> tickets() {
        return query("""
            select id, name, description, price_amount, currency, conditions, booking_url, sort_order
            from ticket_products
            where status = 'published'
            order by sort_order asc
            """);
    }

    public List<Map<String, Object>> events() {
        return query("""
            select id, title, slug, summary, body, event_start_at, event_end_at, promotion_label,
                   sample_image_url, published_at
            from event_posts
            where status = 'published'
            order by published_at desc nulls last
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
            order by published_at desc nulls last
            """);
    }

    private Map<String, Object> heroBanner() {
        List<Map<String, Object>> banners = query("""
            select id, title, subtitle, cta_label, cta_url, sample_image_url
            from banners
            where status = 'published'
              and placement = 'home_hero'
              and (starts_at is null or starts_at <= now())
              and (ends_at is null or ends_at >= now())
            order by sort_order asc
            limit 1
            """);
        return banners.isEmpty() ? null : banners.get(0);
    }

    private List<Map<String, Object>> experiences() {
        List<Map<String, Object>> rows = query("""
            select e.id, e.name, e.slug, e.summary, e.description, e.age_range, e.location_label,
                   e.duration_minutes, e.is_featured, e.sort_order, e.sample_image_url,
                   c.slug as category_slug
            from experiences e
            left join experience_categories c on c.id = e.category_id
            where e.status = 'published'
            order by e.sort_order asc
            """);

        if (rows.isEmpty()) {
            return rows;
        }

        List<Object> ids = rows.stream().map(row -> row.get("id")).filter(Objects::nonNull).toList();
        List<Map<String, Object>> imageRows = jdbc.queryForList("""
            select id, experience_id, secure_url, width, height, format, sort_order
            from experience_images
            where experience_id in (:ids)
            order by sort_order asc
            """, new MapSqlParameterSource("ids", ids));

        Map<Object, List<Map<String, Object>>> imagesByExperience = new LinkedHashMap<>();
        for (Map<String, Object> image : imageRows) {
            Object experienceId = image.remove("experience_id");
            imagesByExperience.computeIfAbsent(experienceId, ignored -> new ArrayList<>()).add(image);
        }

        for (Map<String, Object> experience : rows) {
            List<Map<String, Object>> images = imagesByExperience.getOrDefault(experience.get("id"), List.of());
            experience.put("images", images);
            if (!images.isEmpty() && images.get(0).get("secure_url") != null) {
                experience.put("sample_image_url", images.get(0).get("secure_url"));
            }
        }
        return rows;
    }

    private List<Map<String, Object>> query(String sql) {
        return jdbc.queryForList(sql, Map.of());
    }
}
