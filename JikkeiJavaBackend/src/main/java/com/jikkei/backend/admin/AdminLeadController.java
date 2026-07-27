package com.jikkei.backend.admin;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/admin/content/leads")
public class AdminLeadController {

    private final AdminLeadService leadService;

    public AdminLeadController(AdminLeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public Map<String, Object> list(
        @RequestParam(defaultValue = "1") int contactPage,
        @RequestParam(defaultValue = "1") int b2bPage,
        @RequestParam(defaultValue = "10") int pageSize
    ) {
        return Map.of("ok", true, "mode", "live", "data", leadService.list(contactPage, b2bPage, pageSize));
    }

    @PutMapping("/{type}/{id}/status")
    public Map<String, Object> updateStatus(
        @PathVariable String type,
        @PathVariable UUID id,
        @Valid @RequestBody AdminLeadRequest.Status request
    ) {
        leadService.updateStatus(type, id, request.status());
        return Map.of("ok", true);
    }

    @PostMapping("/{type}/{id}/reply")
    public Map<String, Object> reply(
        @PathVariable String type,
        @PathVariable UUID id,
        @Valid @RequestBody AdminLeadRequest.Reply request
    ) {
        leadService.reply(type, id, request.message());
        return Map.of("ok", true);
    }
}
