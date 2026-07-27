package com.jikkei.backend.admin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AdminAuthRequest(
    @NotBlank @Email @Size(max = 320) String email,
    @NotBlank @Size(max = 512) String password
) {
}
