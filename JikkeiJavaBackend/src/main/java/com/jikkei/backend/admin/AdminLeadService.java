package com.jikkei.backend.admin;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminLeadService {

    private final NamedParameterJdbcTemplate jdbc;
    private final ResendEmailService emailService;

    public AdminLeadService(NamedParameterJdbcTemplate jdbc, ResendEmailService emailService) {
        this.jdbc = jdbc;
        this.emailService = emailService;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> list(int contactPage, int b2bPage, int pageSize) {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("contacts", page("contact_leads", """
            select id, full_name, email, phone, request_type, message, source_url, campaign_source, status, created_at
            from contact_leads order by created_at desc limit :limit offset :offset
            """, contactPage, pageSize));
        data.put("b2b", page("b2b_quote_requests", """
            select id, organization_name, contact_name, email, phone, request_type, expected_date, guest_count,
                   fnb_required, message, status, created_at
            from b2b_quote_requests order by created_at desc limit :limit offset :offset
            """, b2bPage, pageSize));
        return data;
    }

    @Transactional
    public void updateStatus(String type, UUID id, String status) {
        String table = tableFor(type);
        int changed = jdbc.update("update " + table + " set status = :status where id = :id", Map.of("id", id, "status", status));
        if (changed != 1) {
            throw new IllegalArgumentException("Khong tim thay lead.");
        }
    }

    public void reply(String type, UUID id, String message) {
        String table = tableFor(type);
        List<String> emails = jdbc.query("select email from " + table + " where id = :id", Map.of("id", id),
            (resultSet, rowNum) -> resultSet.getString("email"));
        if (emails.isEmpty() || emails.get(0) == null || emails.get(0).isBlank()) {
            throw new IllegalArgumentException("Lead nay khong co email de nhan phan hoi.");
        }
        emailService.sendLeadReply(emails.get(0).trim(), message.trim());
    }

    private Map<String, Object> page(String table, String itemSql, int requestedPage, int requestedPageSize) {
        int currentPage = Math.max(1, requestedPage);
        int pageSize = Math.min(100, Math.max(1, requestedPageSize));
        int total = jdbc.queryForObject("select count(*) from " + table, Map.of(), Integer.class);
        List<Map<String, Object>> items = jdbc.queryForList(itemSql, new MapSqlParameterSource()
            .addValue("limit", pageSize)
            .addValue("offset", (currentPage - 1) * pageSize));
        int totalPages = (int) Math.ceil((double) total / pageSize);
        return Map.of("items", items, "pagination", Map.of(
            "page", currentPage,
            "pageSize", pageSize,
            "total", total,
            "totalPages", totalPages
        ));
    }

    private String tableFor(String type) {
        return switch (type) {
            case "contact" -> "contact_leads";
            case "b2b" -> "b2b_quote_requests";
            default -> throw new IllegalArgumentException("Loai lead khong hop le.");
        };
    }
}
