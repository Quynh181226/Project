package com.jikkei.backend.admin;

import java.util.UUID;

public record AdminPrincipal(UUID sessionId, String csrfTokenHash, UUID id, String email, String fullName, String role) {
}
