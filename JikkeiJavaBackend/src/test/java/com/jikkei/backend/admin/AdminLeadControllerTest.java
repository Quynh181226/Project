package com.jikkei.backend.admin;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AdminLeadController.class)
@Import(SecurityConfig.class)
class AdminLeadControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AdminLeadService leadService;

    @Test
    void exposesSeparatePaginationForContactAndB2bLeads() throws Exception {
        given(leadService.list(anyInt(), anyInt(), anyInt())).willReturn(Map.of(
            "contacts", Map.of("items", java.util.List.of(), "pagination", Map.of("page", 2)),
            "b2b", Map.of("items", java.util.List.of(), "pagination", Map.of("page", 3))
        ));

        mockMvc.perform(get("/admin/content/leads?contactPage=2&b2bPage=3&pageSize=20"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true))
            .andExpect(jsonPath("$.data.contacts.pagination.page").value(2))
            .andExpect(jsonPath("$.data.b2b.pagination.page").value(3));
    }
}
