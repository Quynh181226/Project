package com.foodcourt.backend.admin;

import java.util.UUID;

public record AdminPrincipal(
    UUID sessionId,
    String csrfTokenHash,
    UUID adminId,
    String email,
    String fullName,
    String role
) {}
