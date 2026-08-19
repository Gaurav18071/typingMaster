package com.flapboard;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.request.RegisterRequest;
import com.flapboard.dto.response.AuthResponse;
import com.flapboard.dto.response.TypingSessionResponse;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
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

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class TypingSessionAuthorizationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TypingSessionRepository typingSessionRepository;

    @Autowired
    private com.flapboard.repository.UserWeaknessRepository userWeaknessRepository;

    @Autowired
    private com.flapboard.repository.UserSkillRepository userSkillRepository;

    @Autowired
    private com.flapboard.repository.AdaptivePracticeSessionRepository adaptivePracticeSessionRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        adaptivePracticeSessionRepository.deleteAll();
        userSkillRepository.deleteAll();
        userWeaknessRepository.deleteAll();
        typingSessionRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    @DisplayName("MANDATORY SECURITY TEST: User B cannot access User A's session -> Returns 403 Forbidden")
    void testCrossUserSessionAccessDenied() throws Exception {
        // 1. Register User A
        RegisterRequest registerUserA = new RegisterRequest("User A", "usera@flapboard.dev", "PasswordA123!");
        MvcResult resA = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerUserA)))
                .andExpect(status().isCreated())
                .andReturn();
        AuthResponse authA = objectMapper.readValue(resA.getResponse().getContentAsString(), AuthResponse.class);

        // 2. Register User B
        RegisterRequest registerUserB = new RegisterRequest("User B", "userb@flapboard.dev", "PasswordB123!");
        MvcResult resB = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerUserB)))
                .andExpect(status().isCreated())
                .andReturn();
        AuthResponse authB = objectMapper.readValue(resB.getResponse().getContentAsString(), AuthResponse.class);

        // 3. User A creates typing session
        CreateTypingSessionRequest createReq = new CreateTypingSessionRequest();
        createReq.setMode("time_30");
        createReq.setDurationSeconds(30.0);
        createReq.setWpm(95);
        createReq.setRawWpm(102);
        createReq.setAccuracy(98.2);
        createReq.setCpm(475);
        createReq.setTotalCharacters(240);
        createReq.setCorrectCharacters(235);
        createReq.setIncorrectCharacters(5);
        createReq.setCorrectedErrors(3);
        createReq.setUncorrectedErrors(2);
        createReq.setBackspaceCount(4);
        createReq.setCompletedAt(Instant.now());

        MvcResult sessionResult = mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + authA.getToken())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.wpm", is(95)))
                .andReturn();

        TypingSessionResponse sessionA = objectMapper.readValue(sessionResult.getResponse().getContentAsString(), TypingSessionResponse.class);
        Long sessionAId = sessionA.getId();

        // 4. User A requests own session -> SUCCESS (200 OK)
        mockMvc.perform(get("/api/typing/sessions/" + sessionAId)
                        .header("Authorization", "Bearer " + authA.getToken()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(sessionAId.intValue())))
                .andExpect(jsonPath("$.wpm", is(95)));

        // 5. User B attempts to access User A's session -> FORBIDDEN (403 Access Denied)
        mockMvc.perform(get("/api/typing/sessions/" + sessionAId)
                        .header("Authorization", "Bearer " + authB.getToken()))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status", is(403)))
                .andExpect(jsonPath("$.error", is("Forbidden")));

        // 6. User B requests list of sessions -> does NOT include User A's session
        mockMvc.perform(get("/api/typing/sessions")
                        .header("Authorization", "Bearer " + authB.getToken()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    @DisplayName("Should correctly calculate aggregate progress metrics for user")
    void testUserProgressCalculation() throws Exception {
        RegisterRequest register = new RegisterRequest("Pro Typist", "pro@flapboard.dev", "FastPass123!");
        MvcResult res = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isCreated())
                .andReturn();
        AuthResponse auth = objectMapper.readValue(res.getResponse().getContentAsString(), AuthResponse.class);

        // Create Session 1: 80 WPM, 96% accuracy, 30s
        CreateTypingSessionRequest req1 = new CreateTypingSessionRequest();
        req1.setMode("time_30");
        req1.setDurationSeconds(30.0);
        req1.setWpm(80);
        req1.setRawWpm(85);
        req1.setAccuracy(96.0);
        req1.setCpm(400);
        req1.setTotalCharacters(200);
        req1.setCorrectCharacters(192);
        req1.setIncorrectCharacters(8);

        mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + auth.getToken())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req1)))
                .andExpect(status().isCreated());

        // Create Session 2: 100 WPM, 98% accuracy, 60s
        CreateTypingSessionRequest req2 = new CreateTypingSessionRequest();
        req2.setMode("time_60");
        req2.setDurationSeconds(60.0);
        req2.setWpm(100);
        req2.setRawWpm(105);
        req2.setAccuracy(98.0);
        req2.setCpm(500);
        req2.setTotalCharacters(500);
        req2.setCorrectCharacters(490);
        req2.setIncorrectCharacters(10);

        mockMvc.perform(post("/api/typing/sessions")
                        .header("Authorization", "Bearer " + auth.getToken())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req2)))
                .andExpect(status().isCreated());

        // Check progress endpoint
        mockMvc.perform(get("/api/users/me/progress")
                        .header("Authorization", "Bearer " + auth.getToken()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bestWpm", is(100)))
                .andExpect(jsonPath("$.avgWpm", is(90.0)))
                .andExpect(jsonPath("$.avgAccuracy", is(97.0)))
                .andExpect(jsonPath("$.totalTests", is(2)))
                .andExpect(jsonPath("$.totalTimeSeconds", is(90.0)))
                .andExpect(jsonPath("$.latestSession.wpm", is(100)));
    }
}
