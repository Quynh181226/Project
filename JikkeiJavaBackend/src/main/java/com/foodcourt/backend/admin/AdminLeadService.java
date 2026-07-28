package com.foodcourt.backend.admin;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminLeadService {

    private final NamedParameterJdbcTemplate jdbc;

    public AdminLeadService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> leads(int contactPage, int b2bPage, int pageSize) {
        return Map.of(
            "contacts", pageTable("contact_leads", contactPage, pageSize),
            "b2b", pageTable("catering_requests", b2bPage, pageSize)
        );
    }

    @Transactional
    public void updateLeadStatus(String type, String id, String status) {
        String table = "b2b".equalsIgnoreCase(type) || "catering".equalsIgnoreCase(type)
            ? "catering_requests" : "contact_leads";
        int changed = jdbc.update(
            "update " + table + " set status = :status where id = :id",
            Map.of("status", status.trim(), "id", id)
        );
        if (changed != 1) throw new IllegalArgumentException("Không tìm thấy yêu cầu.");
    }

    @Transactional(readOnly = true)
    public Map<String, Object> careers() {
        List<Map<String, Object>> jobs = jdbc.queryForList(
            "select * from job_posts order by published_at desc", Map.of());
        List<Map<String, Object>> apps = jdbc.queryForList(
            "select * from job_applications order by created_at desc", Map.of());
        return Map.of("jobs", jobs, "applications", apps);
    }

    @Transactional
    public String createJobPost(AdminLeadRequest.JobPost request) {
        String id = UUID.randomUUID().toString();
        jdbc.update("""
            insert into job_posts (id, title, slug, department, location, employment_type, description, requirements, benefits, status)
            values (:id, :title, :slug, :department, :location, :employmentType, :description, :requirements, :benefits, :status)
            """, new MapSqlParameterSource()
            .addValue("id", id)
            .addValue("title", request.title().trim())
            .addValue("slug", request.slug().trim())
            .addValue("department", defaultValue(request.department(), "Vận Hành"))
            .addValue("location", defaultValue(request.location(), "FoodCourt"))
            .addValue("employmentType", defaultValue(request.employmentType(), "FULL_TIME"))
            .addValue("description", defaultValue(request.description(), ""))
            .addValue("requirements", defaultValue(request.requirements(), ""))
            .addValue("benefits", defaultValue(request.benefits(), ""))
            .addValue("status", defaultValue(request.status(), "published")));
        return id;
    }

    @Transactional
    public void updateJobPost(String id, AdminLeadRequest.JobPost request) {
        int changed = jdbc.update("""
            update job_posts set title = :title, slug = :slug, department = :department,
            location = :location, employment_type = :employmentType, description = :description,
            requirements = :requirements, benefits = :benefits, status = :status
            where id = :id
            """, new MapSqlParameterSource()
            .addValue("id", id)
            .addValue("title", request.title().trim())
            .addValue("slug", request.slug().trim())
            .addValue("department", defaultValue(request.department(), "Vận Hành"))
            .addValue("location", defaultValue(request.location(), "FoodCourt"))
            .addValue("employmentType", defaultValue(request.employmentType(), "FULL_TIME"))
            .addValue("description", defaultValue(request.description(), ""))
            .addValue("requirements", defaultValue(request.requirements(), ""))
            .addValue("benefits", defaultValue(request.benefits(), ""))
            .addValue("status", defaultValue(request.status(), "published")));
        if (changed != 1) throw new IllegalArgumentException("Không tìm thấy bài đăng tuyển dụng.");
    }

    @Transactional
    public void updateJobApplicationStatus(String id, String status) {
        int changed = jdbc.update(
            "update job_applications set status = :status where id = :id",
            Map.of("status", status.trim(), "id", id)
        );
        if (changed != 1) throw new IllegalArgumentException("Không tìm thấy hồ sơ ứng tuyển.");
    }

    private Map<String, Object> pageTable(String tableName, int page, int pageSize) {
        int limit = Math.max(pageSize, 1);
        int offset = Math.max((page - 1) * limit, 0);

        Integer count = jdbc.queryForObject("select count(*) from " + tableName, Map.of(), Integer.class);
        int total = count != null ? count : 0;
        int totalPages = (int) Math.ceil((double) total / limit);

        List<Map<String, Object>> items = jdbc.queryForList(
            "select * from " + tableName + " order by created_at desc limit :limit offset :offset",
            Map.of("limit", limit, "offset", offset)
        );

        return Map.of(
            "items", items,
            "pagination", Map.of("page", page, "pageSize", limit, "total", total, "totalPages", totalPages)
        );
    }

    private String defaultValue(String val, String fallback) {
        return val != null && !val.isBlank() ? val.trim() : fallback;
    }
}
