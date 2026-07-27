package com.jikkei.backend.admin;

import com.jikkei.backend.config.JikkeiProperties;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.MediaType;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.Map;

@Component
@ConditionalOnBean(AdminSessionService.class)
public class AdminSessionFilter extends OncePerRequestFilter {

    public static final String ADMIN_ATTRIBUTE = "adminPrincipal";

    private final AdminSessionService sessionService;
    private final JikkeiProperties properties;
    private final ObjectMapper objectMapper;

    public AdminSessionFilter(AdminSessionService sessionService, JikkeiProperties properties, ObjectMapper objectMapper) {
        this.sessionService = sessionService;
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return request.getRequestURI().equals("/admin/auth/login") || !request.getRequestURI().startsWith("/admin/");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
        throws ServletException, IOException {
        String token = readCookie(request, properties.admin().cookieName());
        AdminPrincipal principal = sessionService.findActiveSession(token);
        if (principal == null) {
            writeError(response, HttpServletResponse.SC_UNAUTHORIZED, "Phien admin da het han.");
            return;
        }

        boolean unsafe = !"GET".equals(request.getMethod()) && !"HEAD".equals(request.getMethod()) && !"OPTIONS".equals(request.getMethod());
        if (unsafe && !sessionService.csrfMatches(request.getHeader("X-CSRF-Token"), principal.csrfTokenHash())) {
            writeError(response, HttpServletResponse.SC_FORBIDDEN, "Yeu cau admin khong hop le.");
            return;
        }

        request.setAttribute(ADMIN_ATTRIBUTE, principal);
        filterChain.doFilter(request, response);
    }

    private String readCookie(HttpServletRequest request, String cookieName) {
        if (request.getCookies() == null) {
            return null;
        }
        for (var cookie : request.getCookies()) {
            if (cookieName.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    private void writeError(HttpServletResponse response, int status, String message) throws IOException {
        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        objectMapper.writeValue(response.getOutputStream(), Map.of("ok", false, "message", message));
    }
}
