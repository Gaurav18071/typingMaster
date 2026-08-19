package com.flapboard;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flapboard.dto.request.RegisterRequest;
import com.flapboard.dto.request.SubmitPracticeEvaluationRequest;
import com.flapboard.dto.response.AuthResponse;
import com.flapboard.repository.AdaptivePracticeSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserSkillRepository;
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

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class AdaptiveEngineTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserSkillRepository userSkillRepository;

    @Autowired
    private AdaptivePracticeSessionRepository adaptivePracticeSessionRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private String tokenA;
    private String tokenB;

    @BeforeEach
    void setUp() throws Exception {
        adaptivePracticeSessionRepository.deleteAll();
        userSkillRepository.deleteAll();
        userRepository.deleteAll();

        // User A
        RegisterRequest regA = new RegisterRequest("Alice Adaptive", "alice_adapt@flapboard.dev", "Password123!");
        MvcResult resA = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regA)))
                .andExpect(status().isCreated())
                .andReturn();
        tokenA = objectMapper.readValue(resA.getResponse().getContentAsString(), AuthResponse.class).getToken();

        // User B
        RegisterRequest regB = new RegisterRequest("Bob Adaptive", "bob_adapt@flapboard.dev", "Password123!");
        MvcResult resB = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regB)))
                .andExpect(status().isCreated())
                .andReturn();
        tokenB = objectMapper.readValue(resB.getResponse().getContentAsString(), AuthResponse.class).getToken();
    }

    @Test
    @DisplayName("Case 1 & 8: Fresh user gets valid deterministic practice plan with baseline targets")
    void testNextPlanFreshUser() throws Exception {
        mockMvc.perform(get("/api/adaptive/next-plan")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.primaryTarget", notNullValue()))
                .andExpect(jsonPath("$.difficultyLevel", is(1)))
                .andExpect(jsonPath("$.promptText", notNullValue()))
                .andExpect(jsonPath("$.reason", containsString("bottleneck")));
    }

    @Test
    @DisplayName("Case: Current Focus endpoint returns structured lightweight briefing for dashboard")
    void testCurrentFocusEndpoint() throws Exception {
        mockMvc.perform(get("/api/adaptive/current-focus")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.primaryTarget", notNullValue()))
                .andExpect(jsonPath("$.difficultyLevel", is(1)))
                .andExpect(jsonPath("$.levelName", containsString("Level 1")))
                .andExpect(jsonPath("$.targetAccuracy", is(97.5)))
                .andExpect(jsonPath("$.reason", notNullValue()));
    }

    @Test
    @DisplayName("Case 2 & 3: High accuracy practices increase mastery and escalate difficulty level")
    void testMasteryProgressionAndDifficultyEscalation() throws Exception {
        // Practice 1: 98% accuracy
        SubmitPracticeEvaluationRequest drill1 = new SubmitPracticeEvaluationRequest();
        drill1.setTarget("TH");
        drill1.setDifficultyLevel(1);
        drill1.setAccuracy(98.0);
        drill1.setWpm(80);
        drill1.setDurationSeconds(30.0);
        drill1.setPromptText("the that this then");

        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(drill1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newMastery", greaterThan(20.0)))
                .andExpect(jsonPath("$.newLevel", is(1)));

        // Practice 2: 99% accuracy -> Consecutive success triggers level escalation to Level 2!
        SubmitPracticeEvaluationRequest drill2 = new SubmitPracticeEvaluationRequest();
        drill2.setTarget("TH");
        drill2.setDifficultyLevel(1);
        drill2.setAccuracy(99.0);
        drill2.setWpm(85);
        drill2.setDurationSeconds(30.0);

        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(drill2)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newLevel", is(2)))
                .andExpect(jsonPath("$.levelChange", is(1)))
                .andExpect(jsonPath("$.evaluationMessage", containsString("Promoted to Level 2")));
    }

    @Test
    @DisplayName("Case 4: Consecutive poor performance regresses difficulty gracefully")
    void testDifficultyRegression() throws Exception {
        // First establish Level 2 skill
        SubmitPracticeEvaluationRequest setup = new SubmitPracticeEvaluationRequest();
        setup.setTarget("ER");
        setup.setDifficultyLevel(2);
        setup.setAccuracy(98.5);
        setup.setWpm(70);
        setup.setDurationSeconds(30.0);
        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(setup)))
                .andExpect(status().isOk());

        // Poor run 1: 85% accuracy
        SubmitPracticeEvaluationRequest fail1 = new SubmitPracticeEvaluationRequest();
        fail1.setTarget("ER");
        fail1.setDifficultyLevel(2);
        fail1.setAccuracy(85.0);
        fail1.setWpm(60);
        fail1.setDurationSeconds(30.0);
        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(fail1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newLevel", is(2)));

        // Poor run 2: 84% accuracy -> Triggers regression back to Level 1
        SubmitPracticeEvaluationRequest fail2 = new SubmitPracticeEvaluationRequest();
        fail2.setTarget("ER");
        fail2.setDifficultyLevel(2);
        fail2.setAccuracy(84.0);
        fail2.setWpm(58);
        fail2.setDurationSeconds(30.0);
        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(fail2)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newLevel", is(1)))
                .andExpect(jsonPath("$.levelChange", is(-1)))
                .andExpect(jsonPath("$.evaluationMessage", containsString("Calibrated back to Level 1")));
    }

    @Test
    @DisplayName("Case 5: High speed with poor accuracy (100 WPM, 85% accuracy) does NOT escalate difficulty")
    void testAccuracyPrioritizationOverSpeed() throws Exception {
        SubmitPracticeEvaluationRequest fastButInaccurate = new SubmitPracticeEvaluationRequest();
        fastButInaccurate.setTarget("IN");
        fastButInaccurate.setDifficultyLevel(1);
        fastButInaccurate.setAccuracy(85.0);
        fastButInaccurate.setWpm(110);
        fastButInaccurate.setDurationSeconds(25.0);

        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(fastButInaccurate)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newLevel", is(1)))
                .andExpect(jsonPath("$.masteryDelta", lessThan(0.0)));
    }

    @Test
    @DisplayName("Case 6 & 7: Skill reaches >=90% mastery, moves to MASTERED; and reactivates if accuracy drops")
    void testMasteryCompletionAndReactivation() throws Exception {
        // Repeated high performance to reach MASTERED
        for (int i = 0; i < 6; i++) {
            SubmitPracticeEvaluationRequest req = new SubmitPracticeEvaluationRequest();
            req.setTarget("ST");
            req.setDifficultyLevel(1);
            req.setAccuracy(99.5);
            req.setWpm(90);
            req.setDurationSeconds(30.0);
            mockMvc.perform(post("/api/adaptive/evaluate")
                            .header("Authorization", "Bearer " + tokenA)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isOk());
        }

        mockMvc.perform(get("/api/adaptive/skills")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.masteredSkills", hasSize(greaterThanOrEqualTo(1))))
                .andExpect(jsonPath("$.totalSkillsTracked", is(1)));

        // Now simulate performance drop on the mastered skill
        SubmitPracticeEvaluationRequest dropReq = new SubmitPracticeEvaluationRequest();
        dropReq.setTarget("ST");
        dropReq.setDifficultyLevel(2);
        dropReq.setAccuracy(88.0);
        dropReq.setWpm(70);
        dropReq.setDurationSeconds(30.0);

        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dropReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status", is("IMPROVING")))
                .andExpect(jsonPath("$.evaluationMessage", containsString("Reactivated for active practice rotation")));
    }

    @Test
    @DisplayName("Case 9: User Isolation: User B has 0 skills and receives isolated practice plan")
    void testUserIsolation() throws Exception {
        // User A practices
        SubmitPracticeEvaluationRequest req = new SubmitPracticeEvaluationRequest();
        req.setTarget("TH");
        req.setDifficultyLevel(1);
        req.setAccuracy(99.0);
        req.setWpm(95);
        req.setDurationSeconds(30.0);
        mockMvc.perform(post("/api/adaptive/evaluate")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk());

        // User B has 0 tracked skills
        mockMvc.perform(get("/api/adaptive/skills")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSkillsTracked", is(0)));
    }
}
