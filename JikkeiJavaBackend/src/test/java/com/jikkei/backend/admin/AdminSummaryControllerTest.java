package com.jikkei.backend.admin;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AdminSummaryController.class)
@Import(SecurityConfig.class)
class AdminSummaryControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AdminSummaryService summaryService;

    @Test
    void returnsDashboardCounters() throws Exception {
        given(summaryService.summary()).willReturn(Map.of(
            "content", Map.of("experiences", 3),
            "leads", Map.of("contacts", 2),
            "applications", Map.of("total", 1)
        ));

        mockMvc.perform(get("/admin/content/summary"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.content.experiences").value(3))
            .andExpect(jsonPath("$.data.leads.contacts").value(2));
    }
}
