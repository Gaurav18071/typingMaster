package com.flapboard.service;

import com.flapboard.dto.response.TypingSessionResponse;
import com.flapboard.dto.response.UserProgressResponse;
import com.flapboard.dto.response.UserResponse;
import com.flapboard.entity.TypingSession;
import com.flapboard.entity.User;
import com.flapboard.exception.ResourceNotFoundException;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.security.UserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final TypingSessionRepository typingSessionRepository;

    public UserService(UserRepository userRepository, TypingSessionRepository typingSessionRepository) {
        this.userRepository = userRepository;
        this.typingSessionRepository = typingSessionRepository;
    }

    @Transactional(readOnly = true)
    public UserResponse getCurrentUserProfile(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + principal.getId()));

        return new UserResponse(
                user.getId(),
                user.getDisplayName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );
    }

    @Transactional(readOnly = true)
    public UserProgressResponse getUserProgress(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + principal.getId()));

        UserResponse userResponse = new UserResponse(
                user.getId(),
                user.getDisplayName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );

        Long userId = user.getId();
        Integer bestWpm = typingSessionRepository.findMaxWpmByUserId(userId);
        Double avgWpm = typingSessionRepository.findAvgWpmByUserId(userId);
        Double avgAccuracy = typingSessionRepository.findAvgAccuracyByUserId(userId);
        Long totalTests = typingSessionRepository.countByUserId(userId);
        Double totalTimeSeconds = typingSessionRepository.sumDurationSecondsByUserId(userId);

        Optional<TypingSession> latestOpt = typingSessionRepository.findFirstByUserIdOrderByCompletedAtDesc(userId);
        TypingSessionResponse latestSession = latestOpt.map(this::mapToSessionResponse).orElse(null);

        return new UserProgressResponse(
                userResponse,
                bestWpm != null ? bestWpm : 0,
                avgWpm != null ? Math.round(avgWpm * 10.0) / 10.0 : 0.0,
                avgAccuracy != null ? Math.round(avgAccuracy * 10.0) / 10.0 : 0.0,
                totalTests != null ? totalTests : 0L,
                totalTimeSeconds != null ? Math.round(totalTimeSeconds * 10.0) / 10.0 : 0.0,
                latestSession
        );
    }

    private TypingSessionResponse mapToSessionResponse(TypingSession session) {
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
