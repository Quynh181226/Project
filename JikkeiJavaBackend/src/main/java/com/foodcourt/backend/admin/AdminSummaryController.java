package com.foodcourt.backend.admin;

import com.foodcourt.backend.config.FoodCourtProperties;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/content")
public class AdminSummaryController {

    private final AdminSummaryService summaryService;

    public AdminSummaryController(AdminSummaryService summaryService) {
        this.summaryService = summaryService;
    }

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary(Authentication auth) {
        return ResponseEntity.ok(Map.of("ok", true, "data", summaryService.summary()));
    }
}
