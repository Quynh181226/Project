package com.jikkei.backend.publicapi;

import com.jikkei.backend.config.JikkeiProperties;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
public class PublicChatService {

    private static final long CACHE_MILLIS = 5 * 60 * 1000L;
    private final NamedParameterJdbcTemplate jdbc;
    private final JikkeiProperties properties;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient = HttpClient.newHttpClient();
    private volatile List<KnowledgeItem> cachedKnowledge = List.of();
    private volatile long cachedAt = 0;

    public PublicChatService(NamedParameterJdbcTemplate jdbc, JikkeiProperties properties, ObjectMapper objectMapper) {
        this.jdbc = jdbc;
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    public String answer(PublicChatRequest request) {
        if (properties.gemini() == null || properties.gemini().apiKey() == null || properties.gemini().apiKey().isBlank()) {
            throw new IllegalStateException("Chatbot chua duoc cau hinh Gemini API key.");
        }
        List<PublicChatRequest.ChatMessage> history = request.history() == null ? List.of() : request.history();
        if (history.stream().anyMatch(item -> !item.isAllowedRole())) {
            throw new IllegalArgumentException("Lich su chat khong hop le.");
        }
        String context = matchingContext(request.message(), history);
        if (context.isBlank()) {
            return "Minh chua co thong tin nay tren website Jikkei. Ban co the hoi ve trai nghiem, gia ve, su kien, B2B hoac tuyen dung.";
        }

        try {
            List<Map<String, Object>> contents = new ArrayList<>();
            for (PublicChatRequest.ChatMessage item : history) {
                contents.add(Map.of("role", item.role(), "parts", List.of(Map.of("text", item.content()))));
            }
            contents.add(Map.of("role", "user", "parts", List.of(Map.of("text", request.message().trim()))));
            Map<String, Object> body = Map.of(
                "systemInstruction", Map.of("parts", List.of(Map.of("text", systemInstruction(context)))),
                "contents", contents,
                "generationConfig", Map.of("temperature", 0.2, "maxOutputTokens", 400)
            );
            HttpRequest httpRequest = HttpRequest.newBuilder(URI.create(
                    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"))
                .header("Content-Type", "application/json")
                .header("x-goog-api-key", properties.gemini().apiKey())
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();
            HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                throw new IllegalStateException("Chatbot tam thoi khong phan hoi duoc.");
            }
            return extractAnswer(response.body());
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Chatbot tam thoi khong phan hoi duoc.", exception);
        } catch (Exception exception) {
            if (exception instanceof IllegalStateException) {
                throw (IllegalStateException) exception;
            }
            throw new IllegalStateException("Chatbot tam thoi khong phan hoi duoc.", exception);
        }
    }

    private String matchingContext(String question, List<PublicChatRequest.ChatMessage> history) {
        Set<String> tokens = tokens(question + " " + history.stream().map(PublicChatRequest.ChatMessage::content).reduce("", (left, right) -> left + " " + right));
        return knowledge().stream()
            .map(item -> Map.entry(item, score(item.searchableText(), tokens)))
            .filter(item -> item.getValue() > 0)
            .sorted(Map.Entry.<KnowledgeItem, Integer>comparingByValue(Comparator.reverseOrder()))
            .limit(5)
            .map(item -> item.getKey().text())
            .reduce("", (left, right) -> left.isBlank() ? right : left + "\n\n---\n\n" + right);
    }

    private List<KnowledgeItem> knowledge() {
        if (System.currentTimeMillis() - cachedAt < CACHE_MILLIS && !cachedKnowledge.isEmpty()) {
            return cachedKnowledge;
        }
        List<KnowledgeItem> items = new ArrayList<>();
        append(items, "FAQ", "faq_items", "question, answer", row -> "Cau hoi: " + row.get("question") + "\nTra loi: " + row.get("answer"));
        append(items, "Gia ve", "ticket_products", "name, description, price_amount, currency, conditions", row ->
            "Ten: " + row.get("name") + "\nMo ta: " + row.get("description") + "\nGia: " + row.get("price_amount") + " " + row.get("currency") + "\nDieu kien: " + row.get("conditions"));
        append(items, "Trai nghiem", "experiences", "name, summary, description, age_range, location_label, duration_minutes", row ->
            "Ten: " + row.get("name") + "\nTom tat: " + row.get("summary") + "\nMo ta: " + row.get("description") + "\nDo tuoi: " + row.get("age_range") + "\nVi tri: " + row.get("location_label") + "\nThoi luong: " + row.get("duration_minutes") + " phut");
        append(items, "Su kien", "event_posts", "title, summary, body, event_start_at, event_end_at, promotion_label", row ->
            "Ten: " + row.get("title") + "\nTom tat: " + row.get("summary") + "\nNoi dung: " + row.get("body") + "\nBat dau: " + row.get("event_start_at") + "\nKet thuc: " + row.get("event_end_at"));
        append(items, "Tuyen dung", "job_posts", "title, department, location, employment_type, description, requirements, benefits", row ->
            "Vi tri: " + row.get("title") + "\nBo phan: " + row.get("department") + "\nDia diem: " + row.get("location") + "\nMo ta: " + row.get("description") + "\nYeu cau: " + row.get("requirements"));
        cachedKnowledge = List.copyOf(items);
        cachedAt = System.currentTimeMillis();
        return cachedKnowledge;
    }

    private void append(List<KnowledgeItem> items, String label, String table, String columns, java.util.function.Function<Map<String, Object>, String> formatter) {
        jdbc.queryForList("select " + columns + " from " + table + " where status = 'published'", Map.of()).forEach(row -> {
            String text = label + "\n" + formatter.apply(row);
            items.add(new KnowledgeItem(text, text.toLowerCase(Locale.forLanguageTag("vi-VN"))));
        });
    }

    private Set<String> tokens(String input) {
        Set<String> ignored = Set.of("cua", "va", "la", "co", "cho", "voi", "duoc", "khong", "toi", "minh", "ban", "jikkei", "ve");
        Set<String> tokens = new HashSet<>();
        for (String token : input.toLowerCase(Locale.forLanguageTag("vi-VN")).replaceAll("[^\\p{L}\\p{N}]+", " ").split(" ")) {
            if (token.length() > 1 && !ignored.contains(token)) {
                tokens.add(token);
            }
        }
        return tokens;
    }

    private int score(String searchableText, Set<String> tokens) {
        return (int) tokens.stream().filter(searchableText::contains).count();
    }

    @SuppressWarnings("unchecked")
    private String extractAnswer(String body) throws Exception {
        Map<String, Object> result = objectMapper.readValue(body, Map.class);
        List<Map<String, Object>> candidates = (List<Map<String, Object>>) result.get("candidates");
        if (candidates == null || candidates.isEmpty()) {
            throw new IllegalStateException("Chatbot tam thoi khong phan hoi duoc.");
        }
        Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
        List<Map<String, Object>> parts = content == null ? null : (List<Map<String, Object>>) content.get("parts");
        if (parts == null || parts.isEmpty() || parts.get(0).get("text") == null) {
            throw new IllegalStateException("Chatbot tam thoi khong phan hoi duoc.");
        }
        return String.valueOf(parts.get(0).get("text")).trim();
    }

    private String systemInstruction(String context) {
        return "Ban la chatbot hoi dap cua website Jikkei. Chi tra loi bang tieng Viet dua tren DU LIEU JIKKEI ben duoi. Khong bia thong tin, gia, lich hay chinh sach. Neu du lieu khong du, hay noi ro ban chua co thong tin. Tra loi ngan gon, than thien.\n\nDU LIEU JIKKEI:\n" + context;
    }

    private record KnowledgeItem(String text, String searchableText) {
    }
}
