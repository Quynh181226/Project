package com.jikkei.backend.publicapi;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PublicLeadController.class)
@Import(SecurityConfig.class)
class PublicLeadControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PublicLeadService leadService;

    @Test
    void savesValidContactLead() throws Exception {
        UUID id = UUID.fromString("11111111-1111-4111-8111-111111111111");
        given(leadService.createContactLead(any())).willReturn(id);

        mockMvc.perform(post("/public/contact-leads")
                .contentType(APPLICATION_JSON)
                .content("""
                    {"fullName":"Nguyen Van A","email":"a@example.com","phone":"0900000000",
                     "requestType":"general","message":"Toi can tu van ve dich vu tai Jikkei."}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.ok").value(true))
            .andExpect(jsonPath("$.id").value(id.toString()));
    }

    @Test
    void rejectsInvalidContactLead() throws Exception {
        mockMvc.perform(post("/public/contact-leads")
                .contentType(APPLICATION_JSON)
                .content("{\"fullName\":\"A\",\"message\":\"ngan\"}"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.ok").value(false))
            .andExpect(jsonPath("$.errors.fullName").exists());
    }
}
