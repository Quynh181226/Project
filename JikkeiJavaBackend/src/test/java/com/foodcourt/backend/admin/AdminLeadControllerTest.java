package com.foodcourt.backend.admin;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AdminLeadControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AdminLeadService leadService;

    @Test
    void getLeadsReturnsOk() throws Exception {
        given(leadService.leads(anyInt(), anyInt(), anyInt())).willReturn(Map.of("contacts", Map.of(), "b2b", Map.of()));

        mockMvc.perform(get("/api/admin/content/leads"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true));
    }
}
