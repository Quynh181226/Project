package com.jikkei.backend.publicapi;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/public")
public class PublicChatController {

    private final PublicChatService chatService;

    public PublicChatController(PublicChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/chat")
    public Map<String, Object> chat(@Valid @RequestBody PublicChatRequest request) {
        return Map.of("ok", true, "data", Map.of("answer", chatService.answer(request)));
    }
}
