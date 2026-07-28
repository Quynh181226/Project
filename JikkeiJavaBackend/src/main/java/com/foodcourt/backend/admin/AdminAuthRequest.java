package com.foodcourt.backend.admin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record AdminAuthRequest(
    @NotBlank @Email String email,
    @NotBlank String password
) {}
