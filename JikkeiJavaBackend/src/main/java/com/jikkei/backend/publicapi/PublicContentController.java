package com.jikkei.backend.publicapi;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/public")
public class PublicContentController {

    private final PublicContentService contentService;

    public PublicContentController(PublicContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/home")
    public Map<String, Object> home() {
        return response(contentService.home());
    }

    @GetMapping("/experiences")
    public Map<String, Object> experiences() {
        return response(contentService.experiencePage());
    }

    @GetMapping("/tickets")
    public Map<String, Object> tickets() {
        return response(contentService.tickets());
    }

    @GetMapping("/events")
    public Map<String, Object> events() {
        return response(contentService.events());
    }

    @GetMapping("/faqs")
    public Map<String, Object> faqs() {
        return response(contentService.faqs());
    }

    @GetMapping("/jobs")
    public Map<String, Object> jobs() {
        return response(contentService.jobs());
    }

    private Map<String, Object> response(Object data) {
        return Map.of("ok", true, "mode", "live", "data", data);
    }
}
