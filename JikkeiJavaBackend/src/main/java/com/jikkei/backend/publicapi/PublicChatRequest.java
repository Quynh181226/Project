package com.jikkei.backend.publicapi;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public record PublicChatRequest(
    @NotBlank @Size(max = 500) String message,
    @Size(max = 12) List<@Valid ChatMessage> history
) {
    public record ChatMessage(
        @NotBlank @Size(max = 10) String role,
        @NotBlank @Size(max = 1200) String content
    ) {
        public boolean isAllowedRole() {
            return "user".equals(role) || "model".equals(role);
        }
    }
}
