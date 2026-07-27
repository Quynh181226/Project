package com.jikkei.backend.admin;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public final class AdminCatalogRequest {

    private AdminCatalogRequest() {
    }

    public record Ticket(
        @NotBlank @Size(min = 2, max = 160) String name,
        @Size(max = 2000) String description,
        @NotNull @DecimalMin("0") BigDecimal priceAmount,
        @Size(min = 3, max = 8) String currency,
        @Size(max = 2000) String conditions,
        @Size(max = 2000) String bookingUrl,
        Integer sortOrder,
        @Size(max = 20) String status
    ) {
    }

    public record Faq(
        @NotBlank @Size(min = 2, max = 240) String question,
        @NotBlank @Size(min = 2, max = 2000) String answer,
        @Size(max = 120) String category,
        Integer sortOrder,
        @Size(max = 20) String status
    ) {
    }

    public record Event(
        @NotBlank @Size(min = 2, max = 180) String title,
        @NotBlank @Size(min = 2, max = 140) String slug,
        @Size(max = 1000) String summary,
        @Size(max = 12000) String body,
        OffsetDateTime eventStartAt,
        OffsetDateTime eventEndAt,
        @Size(max = 160) String promotionLabel,
        @Size(max = 2000) String sampleImageUrl,
        java.util.UUID coverAssetId,
        @Size(max = 20) String status,
        OffsetDateTime publishedAt
    ) {
    }
}
