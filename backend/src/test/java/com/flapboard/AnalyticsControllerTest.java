package com.flapboard;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.request.RegisterRequest;
import com.flapboard.dto.response.AuthResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.Instant;
import java.util.UUID;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class AnalyticsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String userToken;
    private String userEmail;

    @BeforeEach
    void setUp() throws Exception {
        userEmail = "analytics." + UUID.randomUUID() + "@flapboard.dev";
        RegisterRequest req = new RegisterRequest("Analytics User", userEmail, "Password123!");

        MvcResult result = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andReturn();

        AuthResponse auth = objectMapper.readValue(result.getResponse().getContentAsString(), AuthResponse.class);
        userToken = auth.getToken();
    }

    private void createSession(int wpm, int rawWpm, double accuracy, int totalChars, int incorrectChars, int backspaces) throws Exception {
        CreateTypingSessionRequest req = new CreateTypingSessionRequest();
        req.setMode("time_30");
        req.setDurationSeconds(30.0);
        req.setWpm(wpm);
        req.setRawWpm(rawWpm);
        req.setAccuracy(accuracy);
        req.setCpm(wpm * 5);
        req.setTotalCharacters(totalChars);
        req.setCorrectCharacters(totalChars - incorrectChars);
        req.setIncorrectCharacters(incorrectChars);
        req.setCorrectedErrors(backspaces);
        req.setUncorrectedErrors(incorrectChars);
        req.setBackspaceCount(backspaces);
        req.setCompletedAt(Instant.now());

        mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated());
    }

    @Test
    void testEmptyAnalyticsOverview() throws Exception {
        mockMvc.perform(get("/api/analytics/overview")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalTests", is(0)))
                .andExpect(jsonPath("$.bestWpm", is(0)))
                .andExpect(jsonPath("$.medianWpm", is(0)))
                .andExpect(jsonPath("$.consistencyScore", is(0.0)))
                .andExpect(jsonPath("$.improvementScore", is(0.0)));
    }

    @Test
    void testPopulatedAnalyticsOverviewAndStreaks() throws Exception {
        createSession(60, 65, 95.0, 150, 5, 2);
        createSession(70, 75, 96.0, 175, 4, 1);
        createSession(80, 85, 98.0, 200, 2, 0);

        mockMvc.perform(get("/api/analytics/overview")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalTests", is(3)))
                .andExpect(jsonPath("$.bestWpm", is(80)))
                .andExpect(jsonPath("$.medianWpm", is(70)))
                .andExpect(jsonPath("$.avgWpm", is(70.0)))
                .andExpect(jsonPath("$.consistencyScore", greaterThan(80.0)))
                .andExpect(jsonPath("$.currentStreakDays", is(1)))
                .andExpect(jsonPath("$.totalCharacters", is(525)))
                .andExpect(jsonPath("$.totalErrors", is(11)));
    }

    @Test
    void testTrendsWithMovingAverages() throws Exception {
        createSession(50, 55, 90.0, 125, 10, 5);
        createSession(60, 65, 92.0, 150, 8, 4);
        createSession(70, 75, 95.0, 175, 5, 2);
        createSession(80, 85, 98.0, 200, 2, 0);

        mockMvc.perform(get("/api/analytics/trends")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.historyPoints", hasSize(4)))
                .andExpect(jsonPath("$.historyPoints[0].movingAvg7Wpm", notNullValue()))
                .andExpect(jsonPath("$.historyPoints[3].sessionQuality", notNullValue()));
    }

    @Test
    void testSessionComparison() throws Exception {
        createSession(60, 65, 92.0, 150, 10, 4); // previous
        createSession(75, 80, 96.0, 180, 5, 1);  // current

        mockMvc.perform(get("/api/analytics/comparison")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hasComparison", is(true)))
                .andExpect(jsonPath("$.wpmDelta", is(15)))
                .andExpect(jsonPath("$.wpmPercentDelta", is(25.0)))
                .andExpect(jsonPath("$.accuracyDelta", is(4.0)))
                .andExpect(jsonPath("$.errorPercentReduction", is(50.0)))
                .andExpect(jsonPath("$.comparisonInsight", containsString("+15 WPM")));
    }

    @Test
    void testUnauthorizedAnalyticsAccessRejected() throws Exception {
        mockMvc.perform(get("/api/analytics/overview"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/analytics/comparison"))
                .andExpect(status().isUnauthorized());
    }
}
