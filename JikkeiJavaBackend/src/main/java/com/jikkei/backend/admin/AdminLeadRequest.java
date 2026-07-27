package com.jikkei.backend.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public final class AdminLeadRequest {

    private AdminLeadRequest() {
    }

    public record Status(
        @NotBlank @Pattern(regexp = "new|assigned|contacted|quoted|won|lost|pending") String status
    ) {
    }

    public record Reply(@NotBlank @Size(max = 4000) String message) {
    }
}
