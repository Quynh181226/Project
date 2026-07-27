package com.jikkei.backend.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "jikkei")
public record JikkeiProperties(String environment, Cors cors, Admin admin, Email email, Gemini gemini) {

    public record Cors(String allowedOrigin) {
    }

    public record Admin(String cookieName, String cookieDomain, String cookieSameSite) {
    }

    public record Email(String resendApiKey, String from) {
    }

    public record Gemini(String apiKey) {
    }
}
