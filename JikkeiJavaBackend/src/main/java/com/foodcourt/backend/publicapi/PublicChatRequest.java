package com.foodcourt.backend.publicapi;

import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record PublicChatRequest(
    @NotBlank String message,
    List<ChatMessage> history
) {
    public record ChatMessage(String role, String content) {}
}
