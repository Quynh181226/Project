package com.jikkei.backend.admin;

import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class AdminSummaryService {

    private final NamedParameterJdbcTemplate jdbc;

    public AdminSummaryService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> summary() {
        Map<String, Object> content = new LinkedHashMap<>();
        content.put("experiences", count("experiences"));
        content.put("tickets", count("ticket_products"));
        content.put("events", count("event_posts"));
        content.put("faqs", count("faq_items"));
        content.put("jobs", count("job_posts"));
        content.put("media", count("media_assets"));
        content.put("banners", count("banners"));
        content.put("redirects", count("redirect_links"));

        Map<String, Object> leads = new LinkedHashMap<>();
        leads.put("contacts", count("contact_leads"));
        leads.put("contactNew", countWithStatus("contact_leads", "new"));
        leads.put("b2b", count("b2b_quote_requests"));
        leads.put("b2bNew", countWithStatus("b2b_quote_requests", "new"));

        Map<String, Object> applications = new LinkedHashMap<>();
        applications.put("total", count("job_applications"));
        applications.put("new", countWithStatus("job_applications", "new"));

        return Map.of("content", content, "leads", leads, "applications", applications);
    }

    private int count(String table) {
        return jdbc.queryForObject("select count(*) from " + table, Map.of(), Integer.class);
    }

    private int countWithStatus(String table, String status) {
        return jdbc.queryForObject("select count(*) from " + table + " where status = :status", Map.of("status", status), Integer.class);
    }
}
