package com.flapboard;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.flapboard.dto.request.LoginRequest;
import com.flapboard.dto.request.RegisterRequest;
import com.flapboard.dto.response.AuthResponse;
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

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private com.flapboard.repository.TypingSessionRepository typingSessionRepository;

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
    @DisplayName("Should successfully register a new user and return JWT token with Role.USER")
    void testRegisterSuccess() throws Exception {
        RegisterRequest request = new RegisterRequest("SpeedTypist", "typist@flapboard.dev", "SecurePass123!");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andExpect(jsonPath("$.tokenType", is("Bearer")))
                .andExpect(jsonPath("$.user.displayName", is("SpeedTypist")))
                .andExpect(jsonPath("$.user.name", is("SpeedTypist")))
                .andExpect(jsonPath("$.user.email", is("typist@flapboard.dev")))
                .andExpect(jsonPath("$.user.role", is("USER")))
                .andExpect(jsonPath("$.user.passwordHash").doesNotExist())
                .andExpect(jsonPath("$.user.password").doesNotExist());
    }

    @Test
    @DisplayName("Should reject duplicate email registration with 409 Conflict")
    void testRegisterDuplicateEmail() throws Exception {
        RegisterRequest first = new RegisterRequest("User One", "duplicate@flapboard.dev", "Password123!");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(first)))
                .andExpect(status().isCreated());

        RegisterRequest duplicate = new RegisterRequest("User Two", "duplicate@flapboard.dev", "DifferentPass123!");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status", is(409)))
                .andExpect(jsonPath("$.error", is("EMAIL_ALREADY_EXISTS")));
    }

    @Test
    @DisplayName("Should reject invalid registration payload with 400 Bad Request")
    void testRegisterInvalidPayload() throws Exception {
        RegisterRequest invalid = new RegisterRequest("", "not-an-email", "123");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.fieldErrors", hasSize(greaterThan(0))));
    }

    @Test
    @DisplayName("Should login registered user and return valid token with role")
    void testLoginSuccess() throws Exception {
        RegisterRequest register = new RegisterRequest("LoginUser", "login@flapboard.dev", "ValidPass123!");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isCreated());

        LoginRequest login = new LoginRequest("login@flapboard.dev", "ValidPass123!");
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(login)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andExpect(jsonPath("$.user.email", is("login@flapboard.dev")))
                .andExpect(jsonPath("$.user.role", is("USER")));
    }

    @Test
    @DisplayName("Should reject invalid login credentials with 401 Unauthorized")
    void testLoginInvalidCredentials() throws Exception {
        RegisterRequest register = new RegisterRequest("LoginUser", "valid@flapboard.dev", "ValidPass123!");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isCreated());

        LoginRequest wrongPass = new LoginRequest("valid@flapboard.dev", "WrongPass999!");
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(wrongPass)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status", is(401)));
    }

    @Test
    @DisplayName("Should retrieve current user when authenticated with Bearer token")
    void testGetMeAuthenticated() throws Exception {
        RegisterRequest register = new RegisterRequest("MeUser", "me@flapboard.dev", "MyPassword123!");
        MvcResult registerResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isCreated())
                .andReturn();

        AuthResponse auth = objectMapper.readValue(registerResult.getResponse().getContentAsString(), AuthResponse.class);

        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + auth.getToken()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.displayName", is("MeUser")))
                .andExpect(jsonPath("$.name", is("MeUser")))
                .andExpect(jsonPath("$.role", is("USER")))
                .andExpect(jsonPath("$.email", is("me@flapboard.dev")));
    }

    @Test
    @DisplayName("Should reject /api/auth/me without authorization token with 401 Unauthorized")
    void testGetMeUnauthorized() throws Exception {
        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized());
    }
}
