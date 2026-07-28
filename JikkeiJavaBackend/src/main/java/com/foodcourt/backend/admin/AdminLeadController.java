package com.foodcourt.backend.admin;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AdminLeadController {

    private final AdminLeadService leadService;

    public AdminLeadController(AdminLeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping("/api/admin/content/leads")
    public ResponseEntity<Map<String, Object>> getLeads(
        @RequestParam(defaultValue = "1") int contactPage,
        @RequestParam(defaultValue = "1") int b2bPage,
        @RequestParam(defaultValue = "10") int pageSize
    ) {
        return ResponseEntity.ok(Map.of("ok", true, "data",
            leadService.leads(contactPage, b2bPage, pageSize)));
    }

    @PutMapping("/api/admin/content/leads/{type}/{id}/status")
    public ResponseEntity<Map<String, Object>> updateLeadStatus(
        @PathVariable String type,
        @PathVariable String id,
        @Valid @RequestBody AdminLeadRequest.UpdateStatus request
    ) {
        leadService.updateLeadStatus(type, id, request.status());
        return ResponseEntity.ok(Map.of("ok", true));
    }

    // Reply stub – kept for frontend compatibility, does nothing destructive
    @PostMapping("/api/admin/content/leads/{type}/{id}/reply")
    public ResponseEntity<Map<String, Object>> replyLead(
        @PathVariable String type,
        @PathVariable String id,
        @RequestBody(required = false) Map<String, String> body
    ) {
        return ResponseEntity.ok(Map.of("ok", true, "message", "Chức năng gửi email trả lời chưa được cấu hình (demo)."));
    }

    @GetMapping("/api/admin/content/careers")
    public ResponseEntity<Map<String, Object>> getCareers() {
        return ResponseEntity.ok(Map.of("ok", true, "data", leadService.careers()));
    }

    @PostMapping("/api/admin/content/careers/jobs")
    public ResponseEntity<Map<String, Object>> createJobPost(
        @Valid @RequestBody AdminLeadRequest.JobPost request
    ) {
        String id = leadService.createJobPost(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping("/api/admin/content/careers/jobs/{id}")
    public ResponseEntity<Map<String, Object>> updateJobPost(
        @PathVariable String id,
        @Valid @RequestBody AdminLeadRequest.JobPost request
    ) {
        leadService.updateJobPost(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    @PutMapping("/api/admin/content/careers/applications/{id}/status")
    public ResponseEntity<Map<String, Object>> updateApplicationStatus(
        @PathVariable String id,
        @Valid @RequestBody AdminLeadRequest.UpdateStatus request
    ) {
        leadService.updateJobApplicationStatus(id, request.status());
        return ResponseEntity.ok(Map.of("ok", true));
    }
}
