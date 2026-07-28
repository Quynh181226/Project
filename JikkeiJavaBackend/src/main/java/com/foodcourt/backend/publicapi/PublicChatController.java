package com.foodcourt.backend.publicapi;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class PublicChatController {

    private final PublicChatService chatService;

    public PublicChatController(PublicChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping({"/api/public/chat", "/api/chat"})
    public ResponseEntity<Map<String, Object>> chat(@Valid @RequestBody PublicChatRequest request) {
        String answer = chatService.chat(request.message(), request.history());
        return ResponseEntity.ok(Map.of("ok", true, "data", Map.of("answer", answer)));
    }
}
