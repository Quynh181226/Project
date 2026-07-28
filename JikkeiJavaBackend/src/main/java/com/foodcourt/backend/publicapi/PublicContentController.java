package com.foodcourt.backend.publicapi;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class PublicContentController {

    private final PublicContentService contentService;

    public PublicContentController(PublicContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping({"/api/public/home", "/api/home"})
    public ResponseEntity<Map<String, Object>> home() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.home()));
    }

    @GetMapping({"/api/public/food-stalls", "/api/food-stalls", "/api/public/experiences", "/api/experiences"})
    public ResponseEntity<Map<String, Object>> foodStalls() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.foodStallPage()));
    }

    @GetMapping({"/api/public/food-stalls/{slug}", "/api/food-stalls/{slug}"})
    public ResponseEntity<Map<String, Object>> foodStallDetail(@PathVariable String slug) {
        Map<String, Object> data = contentService.foodStallDetail(slug);
        return ResponseEntity.ok(Map.of("ok", true, "data", data));
    }

    @GetMapping({"/api/public/dishes", "/api/dishes"})
    public ResponseEntity<Map<String, Object>> dishes() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.foodStalls()));
    }

    @GetMapping({"/api/public/menu-sets", "/api/menu-sets", "/api/public/tickets", "/api/tickets"})
    public ResponseEntity<Map<String, Object>> menuSets() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.menuSets()));
    }

    @GetMapping({"/api/public/events", "/api/events", "/api/public/food-events", "/api/food-events"})
    public ResponseEntity<Map<String, Object>> foodEvents() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.events()));
    }

    @GetMapping({"/api/public/faqs", "/api/faqs"})
    public ResponseEntity<Map<String, Object>> faqs() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.faqs()));
    }

    @GetMapping({"/api/public/jobs", "/api/jobs"})
    public ResponseEntity<Map<String, Object>> jobs() {
        return ResponseEntity.ok(Map.of("ok", true, "data", contentService.jobs()));
    }
}
