package com.foodcourt.backend.admin;

import com.foodcourt.backend.config.FoodCourtProperties;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/auth")
public class AdminAuthController {

    private final AdminSessionService sessionService;
    private final FoodCourtProperties properties;

    public AdminAuthController(AdminSessionService sessionService, FoodCourtProperties properties) {
        this.sessionService = sessionService;
        this.properties = properties;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody AdminAuthRequest request, HttpServletResponse response) {
        AdminSessionService.LoginSession session = sessionService.login(request.email(), request.password());
        if (session == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("ok", false, "message", "Email hoặc mật khẩu không đúng."));
        }

        String cookieName = properties.admin() == null || properties.admin().cookieName() == null ? "foodcourt_admin_session" : properties.admin().cookieName();
        Cookie cookie = new Cookie(cookieName, session.token());
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(12 * 3600);
        response.addCookie(cookie);

        return ResponseEntity.ok(Map.of(
            "ok", true,
            "csrfToken", session.csrfToken(),
            "admin", Map.of(
                "id", session.account().id().toString(),
                "email", session.account().email(),
                "fullName", session.account().fullName(),
                "role", session.account().role()
            )
        ));
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> me(Authentication auth) {
        if (auth == null || !(auth.getPrincipal() instanceof AdminPrincipal principal)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("ok", false));
        }

        String csrfToken = sessionService.rotateCsrfToken(principal.sessionId());
        if (csrfToken == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("ok", false));
        }

        return ResponseEntity.ok(Map.of(
            "ok", true,
            "csrfToken", csrfToken,
            "admin", Map.of(
                "id", principal.adminId().toString(),
                "email", principal.email(),
                "fullName", principal.fullName(),
                "role", principal.role()
            )
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, Object>> logout(HttpServletRequest request, HttpServletResponse response) {
        String cookieName = properties.admin() == null || properties.admin().cookieName() == null ? "foodcourt_admin_session" : properties.admin().cookieName();
        if (request.getCookies() != null) {
            Arrays.stream(request.getCookies())
                .filter(c -> cookieName.equals(c.getName()))
                .findFirst()
                .ifPresent(c -> sessionService.revoke(c.getValue()));
        }

        Cookie cookie = new Cookie(cookieName, "");
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);

        return ResponseEntity.ok(Map.of("ok", true));
    }
}
