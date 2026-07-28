package com.foodcourt.backend.admin;

import com.foodcourt.backend.config.FoodCourtProperties;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

public class AdminSessionFilter extends org.springframework.web.filter.OncePerRequestFilter {

    private final AdminSessionService sessionService;
    private final FoodCourtProperties properties;

    public AdminSessionFilter(AdminSessionService sessionService, FoodCourtProperties properties) {
        this.sessionService = sessionService;
        this.properties = properties;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
        throws ServletException, IOException {

        String token = extractCookieToken(request);
        if (token != null) {
            AdminPrincipal principal = sessionService.findActiveSession(token);
            if (principal != null) {
                var auth = new UsernamePasswordAuthenticationToken(
                    principal,
                    token,
                    List.of(new SimpleGrantedAuthority("ROLE_" + principal.role().toUpperCase()))
                );
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }

        try {
            filterChain.doFilter(request, response);
        } finally {
            SecurityContextHolder.clearContext();
        }
    }

    private String extractCookieToken(HttpServletRequest request) {
        if (request.getCookies() == null) return null;
        String cookieName = properties.admin() == null || properties.admin().cookieName() == null ? "foodcourt_admin_session" : properties.admin().cookieName();
        return Arrays.stream(request.getCookies())
            .filter(c -> cookieName.equals(c.getName()))
            .map(Cookie::getValue)
            .findFirst()
            .orElse(null);
    }
}
