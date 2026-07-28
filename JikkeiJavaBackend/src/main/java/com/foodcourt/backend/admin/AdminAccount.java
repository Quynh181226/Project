package com.foodcourt.backend.admin;

import java.util.UUID;

public record AdminAccount(
    UUID id,
    String email,
    String passwordHash,
    String fullName,
    String role
) {}
