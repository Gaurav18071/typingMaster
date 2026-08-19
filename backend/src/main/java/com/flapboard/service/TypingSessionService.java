package com.flapboard.service;

import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.response.TypingSessionResponse;
import com.flapboard.entity.TypingSession;
import com.flapboard.entity.User;
import com.flapboard.exception.AccessDeniedException;
import com.flapboard.exception.ResourceNotFoundException;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.security.UserPrincipal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TypingSessionService {

    private final TypingSessionRepository typingSessionRepository;
    private final UserRepository userRepository;
    private final com.flapboard.repository.UserWeaknessRepository userWeaknessRepository;

    public TypingSessionService(TypingSessionRepository typingSessionRepository,
                                UserRepository userRepository,
                                com.flapboard.repository.UserWeaknessRepository userWeaknessRepository) {
        this.typingSessionRepository = typingSessionRepository;
        this.userRepository = userRepository;
        this.userWeaknessRepository = userWeaknessRepository;
    }

    @Transactional
    public TypingSessionResponse createSession(CreateTypingSessionRequest request, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + principal.getId()));

        TypingSession session = new TypingSession(
                user,
                request.getMode(),
                request.getDurationSeconds(),
                request.getWpm(),
                request.getRawWpm(),
                request.getAccuracy(),
                request.getCpm(),
                request.getTotalCharacters(),
                request.getCorrectCharacters(),
                request.getIncorrectCharacters(),
                request.getCorrectedErrors(),
                request.getUncorrectedErrors(),
                request.getBackspaceCount(),
                request.getCompletedAt()
        );

        TypingSession savedSession = typingSessionRepository.save(session);

        // If weaknesses were included in the test result, persist them to user_weaknesses table
        if (request.getWeaknesses() != null && !request.getWeaknesses().isEmpty()) {
            for (com.flapboard.dto.request.SaveWeaknessDto w : request.getWeaknesses()) {
                if (w.getTarget() != null && !w.getTarget().trim().isEmpty()) {
                    com.flapboard.entity.UserWeakness weakness = new com.flapboard.entity.UserWeakness(
                            user,
                            savedSession,
                            w.getTarget().trim(),
                            w.getCategory() != null ? w.getCategory() : "character",
                            w.getErrorRate() != null ? w.getErrorRate() : 0.0,
                            w.getStatus() != null ? w.getStatus() : "NEEDS_PRACTICE",
                            request.getIsPractice(),
                            savedSession.getCompletedAt()
                    );
                    userWeaknessRepository.save(weakness);
                }
            }
        } else if (request.getIsPractice() && request.getPracticeTarget() != null) {
            // Practice drill session recording
            double errorRate = Math.max(0.0, (100.0 - request.getAccuracy()) / 100.0);
            com.flapboard.entity.UserWeakness practiceRecord = new com.flapboard.entity.UserWeakness(
                    user,
                    savedSession,
                    request.getPracticeTarget().trim(),
                    "practice_drill",
                    errorRate,
                    errorRate <= 0.05 ? "IMPROVING" : "NEEDS_PRACTICE",
                    true,
                    savedSession.getCompletedAt()
            );
            userWeaknessRepository.save(practiceRecord);
        }

        return mapToResponse(savedSession);
    }

    @Transactional(readOnly = true)
    public List<TypingSessionResponse> getUserSessions(UserPrincipal principal) {
        return typingSessionRepository.findByUserIdOrderByCompletedAtDesc(principal.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Page<TypingSessionResponse> getUserSessionsPaged(UserPrincipal principal, Pageable pageable) {
        return typingSessionRepository.findByUserIdOrderByCompletedAtDesc(principal.getId(), pageable)
                .map(this::mapToResponse);
    }

    @Transactional(readOnly = true)
    public TypingSessionResponse getSessionById(Long id, UserPrincipal principal) {
        TypingSession session = typingSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Typing session not found with id: " + id));

        // Strict Server-Side Authorization check: verify owner
        if (!session.getUser().getId().equals(principal.getId())) {
            throw new AccessDeniedException("Access denied: you do not have permission to view this typing session");
        }

        return mapToResponse(session);
    }

    private TypingSessionResponse mapToResponse(TypingSession session) {
        return new TypingSessionResponse(
                session.getId(),
                session.getUser().getId(),
                session.getMode(),
                session.getDurationSeconds(),
                session.getWpm(),
                session.getRawWpm(),
                session.getAccuracy(),
                session.getCpm(),
                session.getTotalCharacters(),
                session.getCorrectCharacters(),
                session.getIncorrectCharacters(),
                session.getCorrectedErrors(),
                session.getUncorrectedErrors(),
                session.getBackspaceCount(),
                session.getCompletedAt()
        );
    }
}
