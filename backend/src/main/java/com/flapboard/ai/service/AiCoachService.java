package com.flapboard.ai.service;

import com.flapboard.ai.client.LlmClient;
import com.flapboard.ai.dto.AiAnalysisRequest;
import com.flapboard.ai.dto.AiCoachResponse;
import com.flapboard.entity.AiCoachingSession;
import com.flapboard.entity.TypingSession;
import com.flapboard.entity.User;
import com.flapboard.entity.UserWeakness;
import com.flapboard.exception.AccessDeniedException;
import com.flapboard.exception.ResourceNotFoundException;
import com.flapboard.repository.AiCoachingSessionRepository;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserWeaknessRepository;
import com.flapboard.security.UserPrincipal;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AiCoachService {

    private static final Logger logger = LoggerFactory.getLogger(AiCoachService.class);

    private final UserRepository userRepository;
    private final TypingSessionRepository typingSessionRepository;
    private final UserWeaknessRepository userWeaknessRepository;
    private final AiCoachingSessionRepository aiCoachingSessionRepository;
    private final LlmClient llmClient;
    private final DeterministicFallbackCoachService fallbackCoachService;
    private final AiRateLimiter aiRateLimiter;

    public AiCoachService(UserRepository userRepository,
                          TypingSessionRepository typingSessionRepository,
                          UserWeaknessRepository userWeaknessRepository,
                          AiCoachingSessionRepository aiCoachingSessionRepository,
                          LlmClient llmClient,
                          DeterministicFallbackCoachService fallbackCoachService,
                          AiRateLimiter aiRateLimiter) {
        this.userRepository = userRepository;
        this.typingSessionRepository = typingSessionRepository;
        this.userWeaknessRepository = userWeaknessRepository;
        this.aiCoachingSessionRepository = aiCoachingSessionRepository;
        this.llmClient = llmClient;
        this.fallbackCoachService = fallbackCoachService;
        this.aiRateLimiter = aiRateLimiter;
    }

    @Transactional
    public AiCoachResponse analyzeSession(AiAnalysisRequest request, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + principal.getId()));

        TypingSession typingSession = null;

        // 1. If sessionId is provided, fetch and strictly verify ownership
        if (request.getSessionId() != null) {
            typingSession = typingSessionRepository.findById(request.getSessionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Typing session not found with id: " + request.getSessionId()));

            if (!typingSession.getUser().getId().equals(user.getId())) {
                throw new AccessDeniedException("Access denied: you do not have permission to analyze this typing session");
            }

            // Populate request metrics from verified database session
            if (request.getWpm() == null) request.setWpm(typingSession.getWpm());
            if (request.getRawWpm() == null) request.setRawWpm(typingSession.getRawWpm());
            if (request.getAccuracy() == null) request.setAccuracy(typingSession.getAccuracy());
            if (request.getCpm() == null) request.setCpm(typingSession.getCpm());
            if (request.getDurationSeconds() == null) request.setDurationSeconds(typingSession.getDurationSeconds());
            if (request.getMode() == null) request.setMode(typingSession.getMode());
            if (request.getTotalCharacters() == null) request.setTotalCharacters(typingSession.getTotalCharacters());
            if (request.getCorrectCharacters() == null) request.setCorrectCharacters(typingSession.getCorrectCharacters());
            if (request.getIncorrectCharacters() == null) request.setIncorrectCharacters(typingSession.getIncorrectCharacters());
            if (request.getBackspaceCount() == null) request.setBackspaceCount(typingSession.getBackspaceCount());

            // Pull stored weaknesses for this session if available
            List<UserWeakness> sessionWeaknesses = userWeaknessRepository.findByUserIdOrderByRecordedAtDesc(user.getId());
            if (sessionWeaknesses != null && !sessionWeaknesses.isEmpty()) {
                List<String> weakChars = sessionWeaknesses.stream()
                        .filter(w -> "character".equalsIgnoreCase(w.getCategory()) || "single_key".equalsIgnoreCase(w.getCategory()))
                        .map(UserWeakness::getTarget)
                        .distinct()
                        .limit(6)
                        .collect(Collectors.toList());
                if (!weakChars.isEmpty()) {
                    request.setWeakCharacters(weakChars);
                }

                List<String> weakWords = sessionWeaknesses.stream()
                        .filter(w -> "word".equalsIgnoreCase(w.getCategory()) || "bigram".equalsIgnoreCase(w.getCategory()))
                        .map(UserWeakness::getTarget)
                        .distinct()
                        .limit(5)
                        .collect(Collectors.toList());
                if (!weakWords.isEmpty()) {
                    request.setWeakWords(weakWords);
                }
            }
        }

        // 2. Enrich with historical baseline and performance intelligence
        Double avgWpm = typingSessionRepository.findAvgWpmByUserId(user.getId());
        Double avgAcc = typingSessionRepository.findAvgAccuracyByUserId(user.getId());
        Long totalSessions = typingSessionRepository.countByUserId(user.getId());
        List<TypingSession> userSessions = typingSessionRepository.findTop50ByUserIdOrderByCompletedAtDesc(user.getId());

        request.setRecentAvgWpm(avgWpm != null ? avgWpm : 0.0);
        request.setRecentAvgAccuracy(avgAcc != null ? avgAcc : 0.0);
        request.setTotalUserSessions(totalSessions != null ? totalSessions : 0L);

        if (userSessions.size() > 1 && avgWpm != null && avgWpm > 0) {
            double sumSquares = 0.0;
            for (TypingSession s : userSessions) {
                double diff = s.getWpm() - avgWpm;
                sumSquares += diff * diff;
            }
            double stdDev = Math.sqrt(sumSquares / (userSessions.size() - 1));
            double cv = stdDev / avgWpm;
            request.setConsistencyScore(Math.round(Math.max(0.0, Math.min(100.0, 100.0 * (1.0 - cv))) * 10.0) / 10.0);
        }

        // 3. Check rate limiting
        boolean allowedByRateLimit = aiRateLimiter.allowRequest(user.getId());

        AiCoachResponse response = null;

        // 4. If rate limit permits, attempt LLM call
        if (allowedByRateLimit && llmClient.isAvailable()) {
            Optional<AiCoachResponse> llmResponse = llmClient.analyzeTypingPerformance(request);
            if (llmResponse.isPresent()) {
                response = llmResponse.get();
            }
        }

        // 5. If LLM returned empty / unavailable / rate limited, use deterministic fallback
        if (response == null) {
            response = fallbackCoachService.generateFallbackCoaching(request);
        }

        // 6. Record coaching session
        try {
            String focusText = String.join(", ", response.getPracticeFocus());
            if (focusText.length() > 250) {
                focusText = focusText.substring(0, 250);
            }

            AiCoachingSession coachingSession = new AiCoachingSession(
                    user,
                    typingSession,
                    response.getSummary() != null ? response.getSummary() : "Analysis completed",
                    response.getRecommendedDifficulty() != null ? response.getRecommendedDifficulty() : "MEDIUM",
                    focusText,
                    response.getNextSessionGoal() != null ? response.getNextSessionGoal() : "Improve accuracy",
                    response.getProvider() != null ? response.getProvider() : "DETERMINISTIC_FALLBACK"
            );

            aiCoachingSessionRepository.save(coachingSession);
        } catch (Exception e) {
            logger.warn("Could not persist AiCoachingSession: {}", e.getMessage());
        }

        return response;
    }
}
