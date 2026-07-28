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
public class AdminCatalogController {

    private final AdminCatalogService catalogService;

    public AdminCatalogController(AdminCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    // ─── FOOD STALLS ─────────────────────────────────────────────────────────

    @GetMapping({"/api/admin/content/food-stalls", "/api/admin/content/experiences"})
    public ResponseEntity<Map<String, Object>> getFoodStalls() {
        return ResponseEntity.ok(Map.of("ok", true, "data", catalogService.foodStalls()));
    }

    @PostMapping({"/api/admin/content/food-stalls", "/api/admin/content/experiences"})
    public ResponseEntity<Map<String, Object>> createFoodStall(
        @Valid @RequestBody AdminCatalogRequest.FoodStall request
    ) {
        String id = catalogService.createFoodStall(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping({"/api/admin/content/food-stalls/{id}", "/api/admin/content/experiences/{id}"})
    public ResponseEntity<Map<String, Object>> updateFoodStall(
        @PathVariable String id,
        @Valid @RequestBody AdminCatalogRequest.FoodStall request
    ) {
        catalogService.updateFoodStall(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    // ─── DISHES ──────────────────────────────────────────────────────────────

    @GetMapping("/api/admin/content/dishes")
    public ResponseEntity<Map<String, Object>> getDishes(
        @RequestParam(required = false) String foodStallId
    ) {
        return ResponseEntity.ok(Map.of("ok", true, "data", catalogService.dishes(foodStallId)));
    }

    @PostMapping("/api/admin/content/dishes")
    public ResponseEntity<Map<String, Object>> createDish(
        @Valid @RequestBody AdminCatalogRequest.Dish request
    ) {
        String id = catalogService.createDish(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping("/api/admin/content/dishes/{id}")
    public ResponseEntity<Map<String, Object>> updateDish(
        @PathVariable String id,
        @Valid @RequestBody AdminCatalogRequest.Dish request
    ) {
        catalogService.updateDish(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    // ─── MENU SETS ────────────────────────────────────────────────────────────

    @GetMapping({"/api/admin/content/menu-sets", "/api/admin/content/tickets"})
    public ResponseEntity<Map<String, Object>> getMenuSets() {
        return ResponseEntity.ok(Map.of("ok", true, "data", catalogService.menuSets()));
    }

    @PostMapping({"/api/admin/content/menu-sets", "/api/admin/content/tickets"})
    public ResponseEntity<Map<String, Object>> createMenuSet(
        @Valid @RequestBody AdminCatalogRequest.MenuSet request
    ) {
        String id = catalogService.createMenuSet(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping({"/api/admin/content/menu-sets/{id}", "/api/admin/content/tickets/{id}"})
    public ResponseEntity<Map<String, Object>> updateMenuSet(
        @PathVariable String id,
        @Valid @RequestBody AdminCatalogRequest.MenuSet request
    ) {
        catalogService.updateMenuSet(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    // ─── FOOD EVENTS ──────────────────────────────────────────────────────────

    @GetMapping({"/api/admin/content/food-events", "/api/admin/content/events"})
    public ResponseEntity<Map<String, Object>> getEvents() {
        return ResponseEntity.ok(Map.of("ok", true, "data", catalogService.events()));
    }

    @PostMapping({"/api/admin/content/food-events", "/api/admin/content/events"})
    public ResponseEntity<Map<String, Object>> createEvent(
        @Valid @RequestBody AdminCatalogRequest.Event request
    ) {
        String id = catalogService.createEvent(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping({"/api/admin/content/food-events/{id}", "/api/admin/content/events/{id}"})
    public ResponseEntity<Map<String, Object>> updateEvent(
        @PathVariable String id,
        @Valid @RequestBody AdminCatalogRequest.Event request
    ) {
        catalogService.updateEvent(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    // ─── FAQS ────────────────────────────────────────────────────────────────

    @GetMapping("/api/admin/content/faqs")
    public ResponseEntity<Map<String, Object>> getFaqs() {
        return ResponseEntity.ok(Map.of("ok", true, "data", catalogService.faqs()));
    }

    @PostMapping("/api/admin/content/faqs")
    public ResponseEntity<Map<String, Object>> createFaq(
        @Valid @RequestBody AdminCatalogRequest.Faq request
    ) {
        String id = catalogService.createFaq(request);
        return ResponseEntity.ok(Map.of("ok", true, "id", id));
    }

    @PutMapping("/api/admin/content/faqs/{id}")
    public ResponseEntity<Map<String, Object>> updateFaq(
        @PathVariable String id,
        @Valid @RequestBody AdminCatalogRequest.Faq request
    ) {
        catalogService.updateFaq(id, request);
        return ResponseEntity.ok(Map.of("ok", true));
    }
}
