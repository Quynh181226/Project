package com.jikkei.backend.admin;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/admin/content")
public class AdminCatalogController {

    private final AdminCatalogService catalogService;

    public AdminCatalogController(AdminCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/tickets") public Map<String, Object> tickets() { return listed(catalogService.tickets()); }
    @GetMapping("/faqs") public Map<String, Object> faqs() { return listed(catalogService.faqs()); }
    @GetMapping("/events") public Map<String, Object> events() { return listed(catalogService.events()); }

    @PostMapping("/tickets") public ResponseEntity<Map<String, Object>> createTicket(@Valid @RequestBody AdminCatalogRequest.Ticket request) { return created(catalogService.createTicket(request)); }
    @PutMapping("/tickets/{id}") public Map<String, Object> updateTicket(@PathVariable UUID id, @Valid @RequestBody AdminCatalogRequest.Ticket request) { catalogService.updateTicket(id, request); return Map.of("ok", true); }
    @PostMapping("/faqs") public ResponseEntity<Map<String, Object>> createFaq(@Valid @RequestBody AdminCatalogRequest.Faq request) { return created(catalogService.createFaq(request)); }
    @PutMapping("/faqs/{id}") public Map<String, Object> updateFaq(@PathVariable UUID id, @Valid @RequestBody AdminCatalogRequest.Faq request) { catalogService.updateFaq(id, request); return Map.of("ok", true); }
    @PostMapping("/events") public ResponseEntity<Map<String, Object>> createEvent(@Valid @RequestBody AdminCatalogRequest.Event request) { return created(catalogService.createEvent(request)); }
    @PutMapping("/events/{id}") public Map<String, Object> updateEvent(@PathVariable UUID id, @Valid @RequestBody AdminCatalogRequest.Event request) { catalogService.updateEvent(id, request); return Map.of("ok", true); }

    private Map<String, Object> listed(Object data) { return Map.of("ok", true, "mode", "live", "data", data); }
    private ResponseEntity<Map<String, Object>> created(UUID id) { return ResponseEntity.created(URI.create("/admin/content/" + id)).body(Map.of("ok", true, "id", id)); }
}
