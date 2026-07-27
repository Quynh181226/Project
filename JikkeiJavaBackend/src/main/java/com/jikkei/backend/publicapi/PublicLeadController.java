package com.jikkei.backend.publicapi;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/public")
public class PublicLeadController {

    private final PublicLeadService leadService;

    public PublicLeadController(PublicLeadService leadService) {
        this.leadService = leadService;
    }

    @PostMapping("/contact-leads")
    public ResponseEntity<Map<String, Object>> createContactLead(@Valid @RequestBody PublicLeadRequest.Contact request) {
        return created(leadService.createContactLead(request));
    }

    @PostMapping("/b2b-quote-requests")
    public ResponseEntity<Map<String, Object>> createB2bQuoteRequest(@Valid @RequestBody PublicLeadRequest.B2b request) {
        return created(leadService.createB2bQuoteRequest(request));
    }

    @PostMapping("/job-applications")
    public ResponseEntity<Map<String, Object>> createJobApplication(@Valid @RequestBody PublicLeadRequest.JobApplication request) {
        return created(leadService.createJobApplication(request));
    }

    private ResponseEntity<Map<String, Object>> created(UUID id) {
        return ResponseEntity.created(URI.create("/public/leads/" + id))
            .body(Map.of("ok", true, "id", id));
    }
}
