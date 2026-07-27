package com.jikkei.backend.admin;

import com.jikkei.backend.config.JikkeiProperties;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

@Service
public class ResendEmailService {

    private final JikkeiProperties properties;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient = HttpClient.newHttpClient();

    public ResendEmailService(JikkeiProperties properties, ObjectMapper objectMapper) {
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    public void sendLeadReply(String to, String message) {
        if (properties.email() == null || blank(properties.email().resendApiKey()) || blank(properties.email().from())) {
            throw new IllegalStateException("Email reply chua duoc cau hinh.");
        }
        try {
            String body = objectMapper.writeValueAsString(Map.of(
                "from", properties.email().from(),
                "to", new String[] {to},
                "subject", "Phan hoi tu Jikkei",
                "text", message
            ));
            HttpRequest request = HttpRequest.newBuilder(URI.create("https://api.resend.com/emails"))
                .header("Authorization", "Bearer " + properties.email().resendApiKey())
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                throw new IllegalStateException("Khong gui duoc email phan hoi.");
            }
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Khong gui duoc email phan hoi.", exception);
        } catch (Exception exception) {
            if (exception instanceof IllegalStateException) {
                throw (IllegalStateException) exception;
            }
            throw new IllegalStateException("Khong gui duoc email phan hoi.", exception);
        }
    }

    private boolean blank(String value) {
        return value == null || value.isBlank();
    }
}
