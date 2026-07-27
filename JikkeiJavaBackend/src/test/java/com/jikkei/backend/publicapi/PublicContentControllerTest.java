package com.jikkei.backend.publicapi;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PublicContentController.class)
@Import(SecurityConfig.class)
class PublicContentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PublicContentService contentService;

    @Test
    void returnsTicketShapeExpectedByFrontend() throws Exception {
        given(contentService.tickets()).willReturn(List.of(Map.of(
            "id", "ticket-1",
            "name", "Ve ngay",
            "price_amount", 120000
        )));

        mockMvc.perform(get("/public/tickets"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true))
            .andExpect(jsonPath("$.mode").value("live"))
            .andExpect(jsonPath("$.data[0].price_amount").value(120000));
    }
}
