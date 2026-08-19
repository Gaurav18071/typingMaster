package com.flapboard;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.request.RegisterRequest;
import com.flapboard.dto.request.SaveWeaknessDto;
import com.flapboard.dto.response.AuthResponse;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserWeaknessRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.Instant;
import java.util.Collections;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class ProgressControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TypingSessionRepository typingSessionRepository;

    @Autowired
    private UserWeaknessRepository userWeaknessRepository;

    @Autowired
    private com.flapboard.repository.UserSkillRepository userSkillRepository;

    @Autowired
    private com.flapboard.repository.AdaptivePracticeSessionRepository adaptivePracticeSessionRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private String tokenA;
    private String tokenB;

    @BeforeEach
    void setUp() throws Exception {
        adaptivePracticeSessionRepository.deleteAll();
        userSkillRepository.deleteAll();
        userWeaknessRepository.deleteAll();
        typingSessionRepository.deleteAll();
        userRepository.deleteAll();

        // Register User A
        RegisterRequest regA = new RegisterRequest("Alice", "alice_prog@flapboard.dev", "Pass123!");
        MvcResult resA = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regA)))
                .andExpect(status().isCreated())
                .andReturn();
        tokenA = objectMapper.readValue(resA.getResponse().getContentAsString(), AuthResponse.class).getToken();

        // Register User B
        RegisterRequest regB = new RegisterRequest("Bob", "bob_prog@flapboard.dev", "Pass123!");
        MvcResult resB = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regB)))
                .andExpect(status().isCreated())
                .andReturn();
        tokenB = objectMapper.readValue(resB.getResponse().getContentAsString(), AuthResponse.class).getToken();
    }

    @Test
    @DisplayName("Empty history returns valid structured zero-state overview")
    void testEmptyOverview() throws Exception {
        mockMvc.perform(get("/api/progress/overview")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bestWpm", is(0)))
                .andExpect(jsonPath("$.totalTests", is(0)));
    }

    @Test
    @DisplayName("Less than 5 sessions returns INSUFFICIENT_DATA trend status")
    void testInsufficientDataTrend() throws Exception {
        // Create 2 sessions
        CreateTypingSessionRequest s1 = new CreateTypingSessionRequest();
        s1.setMode("time_30");
        s1.setDurationSeconds(30.0);
        s1.setWpm(70);
        s1.setRawWpm(75);
        s1.setAccuracy(96.0);
        s1.setCpm(350);
        s1.setTotalCharacters(175);
        s1.setCorrectCharacters(168);
        s1.setIncorrectCharacters(7);

        mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(s1)))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/progress/trends")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.trendStatus", is("INSUFFICIENT_DATA")))
                .andExpect(jsonPath("$.historyPoints", hasSize(1)));
    }

    @Test
    @DisplayName("6 accelerating sessions computes IMPROVING trend status and personal records")
    void testImprovingTrendAndRecords() throws Exception {
        int[] wpms = {60, 65, 72, 78, 85, 92};
        for (int wpm : wpms) {
            CreateTypingSessionRequest s = new CreateTypingSessionRequest();
            s.setMode("time_30");
            s.setDurationSeconds(30.0);
            s.setWpm(wpm);
            s.setRawWpm(wpm + 5);
            s.setAccuracy(98.0);
            s.setCpm(wpm * 5);
            s.setTotalCharacters(wpm * 2);
            s.setCorrectCharacters(wpm * 2 - 2);
            s.setIncorrectCharacters(2);
            s.setBackspaceCount(1);
            s.setWeaknesses(Collections.singletonList(new SaveWeaknessDto("TH", "bigram", 0.10, "NEEDS_PRACTICE")));

            mockMvc.perform(post("/api/typing/sessions")
                            .header("Authorization", "Bearer " + tokenA)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(s)))
                    .andExpect(status().isCreated());
        }

        // Check Trends
        mockMvc.perform(get("/api/progress/trends")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.trendStatus", is("IMPROVING")))
                .andExpect(jsonPath("$.wpmSlope", greaterThan(0.3)))
                .andExpect(jsonPath("$.historyPoints", hasSize(6)));

        // Check Records
        mockMvc.perform(get("/api/progress/records")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fastestWpm", is(92)))
                .andExpect(jsonPath("$.bestAccuracy", is(98.0)));

        // Check Weaknesses
        mockMvc.perform(get("/api/progress/weaknesses")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalWeaknessesTracked", is(1)));

        // Check Recommendation
        mockMvc.perform(get("/api/progress/recommendation")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.actionType", notNullValue()));
    }

    @Test
    @DisplayName("User Isolation: User B receives empty progress when only User A has typed")
    void testUserIsolation() throws Exception {
        CreateTypingSessionRequest s = new CreateTypingSessionRequest();
        s.setMode("time_30");
        s.setDurationSeconds(30.0);
        s.setWpm(100);
        s.setRawWpm(105);
        s.setAccuracy(99.0);
        s.setCpm(500);
        s.setTotalCharacters(250);
        s.setCorrectCharacters(248);
        s.setIncorrectCharacters(2);

        mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(s)))
                .andExpect(status().isCreated());

        // User A has 100 WPM
        mockMvc.perform(get("/api/progress/overview")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bestWpm", is(100)));

        // User B has 0 WPM and 0 tests
        mockMvc.perform(get("/api/progress/overview")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bestWpm", is(0)))
                .andExpect(jsonPath("$.totalTests", is(0)));
    }

    @Test
    @DisplayName("Unauthenticated request to /api/progress/* returns 401 Unauthorized")
    void testUnauthorizedAccess() throws Exception {
        mockMvc.perform(get("/api/progress/overview"))
                .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/progress/trends"))
                .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/progress/records"))
                .andExpect(status().isUnauthorized());
    }
}
