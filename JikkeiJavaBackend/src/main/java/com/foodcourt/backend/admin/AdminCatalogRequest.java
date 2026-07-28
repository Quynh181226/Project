package com.foodcourt.backend.admin;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class AdminCatalogRequest {

    public record FoodStall(
        @NotBlank String name,
        @NotBlank String slug,
        String categoryId,
        String summary,
        String description,
        String cuisineType,
        String locationLabel,
        String openingHours,
        Boolean isFeatured,
        Integer sortOrder,
        String sampleImageUrl,
        String status
    ) {}

    public record Dish(
        @NotBlank String foodStallId,
        @NotBlank String name,
        String slug,
        String description,
        BigDecimal priceAmount,
        String currency,
        String categoryName,
        String sampleImageUrl,
        Boolean isAvailable,
        Boolean isFeatured,
        Integer sortOrder,
        String status
    ) {}

    public record MenuSet(
        @NotBlank String name,
        String description,
        BigDecimal priceAmount,
        String currency,
        String conditions,
        String sampleImageUrl,
        Integer sortOrder,
        String status
    ) {}

    public record Faq(
        @NotBlank String question,
        @NotBlank String answer,
        String category,
        Integer sortOrder,
        String status
    ) {}

    public record Event(
        @NotBlank String title,
        @NotBlank String slug,
        String summary,
        String body,
        LocalDateTime eventStartAt,
        LocalDateTime eventEndAt,
        String promotionLabel,
        String sampleImageUrl,
        String status,
        LocalDateTime publishedAt
    ) {}
}
