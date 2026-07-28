package com.foodcourt.backend.admin;

import jakarta.validation.constraints.NotBlank;

public class AdminLeadRequest {

    public record UpdateStatus(@NotBlank String status) {}

    public record ReplyMessage(@NotBlank String message) {}

    public record JobPost(
        @NotBlank String title,
        @NotBlank String slug,
        String department,
        String location,
        String employmentType,
        String description,
        String requirements,
        String benefits,
        String status
    ) {}
}
