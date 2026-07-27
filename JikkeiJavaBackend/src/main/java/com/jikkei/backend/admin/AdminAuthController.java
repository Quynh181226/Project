package com.jikkei.backend.admin;

import com.jikkei.backend.config.JikkeiProperties;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/admin/auth")
public class AdminAuthController {

    private final AdminSessionService sessionService;
    private final JikkeiProperties properties;

    public AdminAuthController(AdminSessionService sessionService, JikkeiProperties properties) {
        this.sessionService = sessionService;
        this.properties = properties;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody AdminAuthRequest request) {
        AdminSessionService.LoginSession session = sessionService.login(request.email(), request.password());
        if (session == null) {
            return ResponseEntity.status(401).body(Map.of("ok", false, "message", "Email hoac mat khau khong dung."));
        }

        return ResponseEntity.ok()
            .header("Set-Cookie", sessionCookie(session.token(), Duration.ofHours(12)).toString())
            .body(sessionResponse(session.csrfToken(), session.account()));
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> me(HttpServletRequest request) {
        AdminPrincipal principal = (AdminPrincipal) request.getAttribute(AdminSessionFilter.ADMIN_ATTRIBUTE);
        String csrfToken = sessionService.rotateCsrfToken(principal.sessionId());
        if (csrfToken == null) {
            return ResponseEntity.status(401).body(Map.of("ok", false, "message", "Phien admin da het han."));
        }
        return ResponseEntity.ok(sessionResponse(csrfToken, principal));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request) {
        sessionService.revoke(readCookie(request));
        return ResponseEntity.noContent()
            .header("Set-Cookie", sessionCookie("", Duration.ZERO).toString())
            .build();
    }

    private Map<String, Object> sessionResponse(String csrfToken, AdminAccount account) {
        return sessionResponse(csrfToken, new AdminPrincipal(null, null, account.id(), account.email(), account.fullName(), account.role()));
    }

    private Map<String, Object> sessionResponse(String csrfToken, AdminPrincipal principal) {
        Map<String, Object> admin = new LinkedHashMap<>();
        admin.put("id", principal.id());
        admin.put("email", principal.email());
        admin.put("fullName", principal.fullName());
        admin.put("role", principal.role());
        return Map.of("ok", true, "csrfToken", csrfToken, "admin", admin);
    }

    private ResponseCookie sessionCookie(String token, Duration maxAge) {
        ResponseCookie.ResponseCookieBuilder cookie = ResponseCookie.from(properties.admin().cookieName(), token)
            .httpOnly(true)
            .secure("production".equalsIgnoreCase(properties.environment()))
            .sameSite(properties.admin().cookieSameSite())
            .path("/")
            .maxAge(maxAge);
        if (properties.admin().cookieDomain() != null && !properties.admin().cookieDomain().isBlank()) {
            cookie.domain(properties.admin().cookieDomain());
        }
        return cookie.build();
    }

    private String readCookie(HttpServletRequest request) {
        if (request.getCookies() == null) {
            return null;
        }
        for (var cookie : request.getCookies()) {
            if (properties.admin().cookieName().equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }
}
