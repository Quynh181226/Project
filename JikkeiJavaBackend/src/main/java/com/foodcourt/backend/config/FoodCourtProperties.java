package com.foodcourt.backend.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "foodcourt")
public record FoodCourtProperties(
    Cors cors,
    Admin admin
) {
    public record Cors(String allowedOrigin) {}
    public record Admin(String cookieName, String cookieDomain, String cookieSameSite) {}
}
