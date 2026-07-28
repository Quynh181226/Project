package com.foodcourt.backend.publicapi;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PublicChatControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private PublicChatService chatService;

    @Test
    void chatReturnsAnswer() throws Exception {
        given(chatService.chat(anyString(), any())).willReturn("Phản hồi mẫu.");

        mockMvc.perform(post("/api/public/chat")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"message":"Xin chào"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ok").value(true))
            .andExpect(jsonPath("$.data.answer").value("Phản hồi mẫu."));
    }
}
