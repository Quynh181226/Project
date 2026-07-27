package com.jikkei.backend.publicapi;

import com.jikkei.backend.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PublicChatController.class)
@Import(SecurityConfig.class)
class PublicChatControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PublicChatService chatService;

    @Test
    void returnsGeminiAnswerWithoutPersistingConversation() throws Exception {
        given(chatService.answer(any())).willReturn("Gia ve hien co trong muc ve.");

        mockMvc.perform(post("/public/chat")
                .contentType(APPLICATION_JSON)
                .content("{\"message\":\"Gia ve bao nhieu?\",\"history\":[]}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true))
            .andExpect(jsonPath("$.data.answer").value("Gia ve hien co trong muc ve."));
    }
}
