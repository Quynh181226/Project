package com.jikkei.backend.admin;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/admin/content")
public class AdminSummaryController {

    private final AdminSummaryService summaryService;

    public AdminSummaryController(AdminSummaryService summaryService) {
        this.summaryService = summaryService;
    }

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        return Map.of("ok", true, "mode", "live", "data", summaryService.summary());
    }
}
