package com.foodcourt.backend.publicapi;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class PublicLeadController {

    private final PublicLeadService leadService;

    public PublicLeadController(PublicLeadService leadService) {
        this.leadService = leadService;
    }

    @PostMapping({"/api/public/contact-leads", "/api/contact-leads"})
    public ResponseEntity<Map<String, Object>> submitContact(@Valid @RequestBody PublicLeadRequest.Contact request) {
        leadService.submitContact(request);
        return ResponseEntity.ok(Map.of("ok", true, "message", "Cảm ơn bạn đã liên hệ với FoodCourt. Chúng tôi sẽ phản hồi sớm nhất!"));
    }

    @PostMapping({"/api/public/catering-requests", "/api/catering-requests", "/api/public/b2b-quote-requests", "/api/b2b-quote-requests"})
    public ResponseEntity<Map<String, Object>> submitCatering(@Valid @RequestBody PublicLeadRequest.Catering request) {
        leadService.submitCatering(request);
        return ResponseEntity.ok(Map.of("ok", true, "message", "Yêu cầu báo giá đặt tiệc FoodCourt đã được gửi thành công."));
    }

    @PostMapping({"/api/public/job-applications", "/api/job-applications"})
    public ResponseEntity<Map<String, Object>> submitApplication(@Valid @RequestBody PublicLeadRequest.JobApplication request) {
        leadService.submitApplication(request);
        return ResponseEntity.ok(Map.of("ok", true, "message", "Cảm ơn bạn đã ứng tuyển vào FoodCourt."));
    }
}
