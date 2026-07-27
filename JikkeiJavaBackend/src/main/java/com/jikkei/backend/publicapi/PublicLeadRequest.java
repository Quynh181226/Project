package com.jikkei.backend.publicapi;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public final class PublicLeadRequest {

    private PublicLeadRequest() {
    }

    public record Contact(
        @NotBlank @Size(min = 2, max = 120) String fullName,
        @Email @Size(max = 320) String email,
        @Size(max = 30) String phone,
        @Size(min = 2, max = 80) String requestType,
        @NotBlank @Size(min = 10, max = 2000) String message,
        @Size(max = 2048) String sourceUrl,
        @Size(max = 160) String campaignSource
    ) {
    }

    public record B2b(
        @NotBlank @Size(min = 2, max = 160) String organizationName,
        @NotBlank @Size(min = 2, max = 120) String contactName,
        @Email @Size(max = 320) String email,
        @NotBlank @Size(min = 8, max = 30) String phone,
        @Size(min = 2, max = 80) String requestType,
        LocalDate expectedDate,
        @Positive Integer guestCount,
        Boolean fnbRequired,
        @Size(max = 2000) String message
    ) {
    }

    public record JobApplication(
        UUID jobPostId,
        @NotBlank @Size(min = 2, max = 120) String fullName,
        @NotBlank @Email @Size(max = 320) String email,
        @Size(max = 30) String phone,
        UUID cvAssetId,
        @Size(max = 2048) String cvUrl,
        @Size(max = 4000) String coverNote
    ) {
    }
}
