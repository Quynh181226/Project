package com.foodcourt.backend.publicapi;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PublicLeadControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private PublicLeadService leadService;

    @Test
    void submitContactReturnsOk() throws Exception {
        mockMvc.perform(post("/api/public/contact-leads")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"fullName":"Nguyen Van A","email":"a@example.com","message":"Xin chao"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true));
    }
}
