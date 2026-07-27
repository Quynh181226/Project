package com.jikkei.backend.admin;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.OffsetDateTime;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AdminAuthController.class)
@Import(SecurityConfig.class)
class AdminAuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AdminSessionService sessionService;

    @Test
    void loginSetsHttpOnlyCookieAndReturnsCsrfToken() throws Exception {
        AdminAccount account = new AdminAccount(
            UUID.fromString("11111111-1111-4111-8111-111111111111"),
            "jikkei@dev.com", "unused", "Dinh Dinh Thanh", "owner"
        );
        given(sessionService.login(eq("jikkei@dev.com"), eq("hash"))).willReturn(
            new AdminSessionService.LoginSession("opaque-token", "csrf-token", OffsetDateTime.now().plusHours(12), UUID.randomUUID(), account)
        );

        mockMvc.perform(post("/admin/auth/login")
                .contentType(APPLICATION_JSON)
                .content("{\"email\":\"jikkei@dev.com\",\"password\":\"hash\"}"))
            .andExpect(status().isOk())
            .andExpect(header().string("Set-Cookie", org.hamcrest.Matchers.containsString("HttpOnly")))
            .andExpect(jsonPath("$.csrfToken").value("csrf-token"))
            .andExpect(jsonPath("$.admin.role").value("owner"));
    }
}
