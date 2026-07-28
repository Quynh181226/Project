package com.foodcourt.backend.publicapi;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class PublicLeadRequest {

    public record Contact(
        @NotBlank String fullName,
        @Email String email,
        String phone,
        String requestType,
        @NotBlank String message,
        String sourceUrl,
        String campaignSource
    ) {}

    public record Catering(
        @NotBlank String organizationName,
        @NotBlank String contactName,
        @Email String email,
        @NotBlank String phone,
        String requestType,
        String expectedDate,
        @Min(1) Integer guestCount,
        Boolean fnbRequired,
        String message
    ) {}

    public record JobApplication(
        String jobPostId,
        @NotBlank String fullName,
        @NotBlank @Email String email,
        String phone,
        String cvUrl,
        String coverNote
    ) {}
}
