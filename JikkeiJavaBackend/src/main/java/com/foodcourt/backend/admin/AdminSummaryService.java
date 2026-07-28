package com.foodcourt.backend.admin;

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
        Map<String, Object> contentMap = new LinkedHashMap<>();
        contentMap.put("experiences", count("food_stalls"));
        contentMap.put("foodStalls", count("food_stalls"));
        contentMap.put("dishes", count("dishes"));
        contentMap.put("tickets", count("menu_sets"));
        contentMap.put("menuSets", count("menu_sets"));
        contentMap.put("events", count("food_events"));
        contentMap.put("faqs", count("faq_items"));
        contentMap.put("jobs", count("job_posts"));
        contentMap.put("media", count("media_assets"));
        contentMap.put("banners", count("banners"));
        contentMap.put("orders", count("orders"));

        return Map.of(
            "content", contentMap,
            "leads", Map.of(
                "contacts", count("contact_leads"),
                "contactNew", countWhere("contact_leads", "status = 'new'"),
                "b2b", count("catering_requests"),
                "b2bNew", countWhere("catering_requests", "status = 'new'")
            ),
            "applications", Map.of(
                "total", count("job_applications"),
                "new", countWhere("job_applications", "status = 'new'")
            )
        );
    }

    private int count(String table) {
        Integer val = jdbc.queryForObject("select count(*) from " + table, Map.of(), Integer.class);
        return val != null ? val : 0;
    }

    private int countWhere(String table, String condition) {
        Integer val = jdbc.queryForObject("select count(*) from " + table + " where " + condition, Map.of(), Integer.class);
        return val != null ? val : 0;
    }
}
