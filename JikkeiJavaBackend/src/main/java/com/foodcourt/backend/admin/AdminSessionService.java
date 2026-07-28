package com.foodcourt.backend.admin;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminSessionService {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();
    private static final int SESSION_HOURS = 12;

    private final NamedParameterJdbcTemplate jdbc;
    private final PasswordEncoder passwordEncoder;

    public AdminSessionService(NamedParameterJdbcTemplate jdbc, PasswordEncoder passwordEncoder) {
        this.jdbc = jdbc;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public LoginSession login(String email, String password) {
        List<AdminAccount> accounts = jdbc.query("""
            select id, email, password_hash, full_name, role
            from admin_accounts
            where lower(email) = lower(:email)
            limit 1
            """, Map.of("email", email.trim()), (rs, rowNum) -> new AdminAccount(
                UUID.fromString(rs.getString("id")),
                rs.getString("email"),
                rs.getString("password_hash"),
                rs.getString("full_name"),
                rs.getString("role")
            ));

        if (accounts.isEmpty()) {
            return null;
        }

        AdminAccount account = accounts.get(0);
        if (!passwordMatches(password, account.passwordHash())) {
            return null;
        }

        if (!account.passwordHash().startsWith("$2")) {
            jdbc.update("update admin_accounts set password_hash = :passwordHash where id = :id", Map.of(
                "id", account.id().toString(),
                "passwordHash", passwordEncoder.encode(password)
            ));
        }

        String token = randomToken();
        String csrfToken = randomToken();
        LocalDateTime expiresAt = LocalDateTime.now().plusHours(SESSION_HOURS);
        UUID sessionId = UUID.randomUUID();

        jdbc.update("""
            insert into admin_sessions (id, admin_id, token_hash, csrf_token, expires_at)
            values (:id, :adminId, :tokenHash, :csrfToken, :expiresAt)
            """, new MapSqlParameterSource()
            .addValue("id", sessionId.toString())
            .addValue("adminId", account.id().toString())
            .addValue("tokenHash", sha256(token))
            .addValue("csrfToken", sha256(csrfToken))
            .addValue("expiresAt", expiresAt));

        return new LoginSession(token, csrfToken, expiresAt, sessionId, account);
    }

    @Transactional(readOnly = true)
    public AdminPrincipal findActiveSession(String token) {
        if (token == null || token.isBlank()) {
            return null;
        }

        List<AdminPrincipal> sessions = jdbc.query("""
            select s.id as session_id, s.csrf_token, a.id as admin_id, a.email, a.full_name, a.role
            from admin_sessions s
            join admin_accounts a on a.id = s.admin_id
            where s.token_hash = :tokenHash
              and s.expires_at > now()
            limit 1
            """, Map.of("tokenHash", sha256(token)), (rs, rowNum) -> new AdminPrincipal(
                UUID.fromString(rs.getString("session_id")),
                rs.getString("csrf_token"),
                UUID.fromString(rs.getString("admin_id")),
                rs.getString("email"),
                rs.getString("full_name"),
                rs.getString("role")
            ));
        return sessions.isEmpty() ? null : sessions.get(0);
    }

    @Transactional
    public String rotateCsrfToken(UUID sessionId) {
        String csrfToken = randomToken();
        int updated = jdbc.update("""
            update admin_sessions
            set csrf_token = :csrfToken
            where id = :sessionId and expires_at > now()
            """, Map.of("sessionId", sessionId.toString(), "csrfToken", sha256(csrfToken)));
        return updated == 1 ? csrfToken : null;
    }

    @Transactional
    public void revoke(String token) {
        if (token != null && !token.isBlank()) {
            jdbc.update("delete from admin_sessions where token_hash = :tokenHash", Map.of("tokenHash", sha256(token)));
        }
    }

    public boolean csrfMatches(String csrfToken, String expectedHash) {
        if (csrfToken == null || expectedHash == null) {
            return false;
        }
        return MessageDigest.isEqual(
            sha256(csrfToken).getBytes(StandardCharsets.UTF_8),
            expectedHash.getBytes(StandardCharsets.UTF_8)
        );
    }

    private boolean passwordMatches(String password, String hash) {
        if (hash != null && hash.startsWith("$2")) {
            return passwordEncoder.matches(password, hash);
        }
        return hash != null && MessageDigest.isEqual(
            sha256(password).getBytes(StandardCharsets.UTF_8),
            hash.getBytes(StandardCharsets.UTF_8)
        );
    }

    private String randomToken() {
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String sha256(String value) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8));
            StringBuilder result = new StringBuilder(digest.length * 2);
            for (byte item : digest) {
                result.append(String.format("%02x", item));
            }
            return result.toString();
        } catch (Exception exception) {
            throw new IllegalStateException("SHA-256 is unavailable", exception);
        }
    }

    public record LoginSession(String token, String csrfToken, LocalDateTime expiresAt, UUID sessionId, AdminAccount account) {
    }
}
