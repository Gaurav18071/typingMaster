package com.flapboard.repository;

import com.flapboard.entity.AiCoachingSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AiCoachingSessionRepository extends JpaRepository<AiCoachingSession, Long> {

    List<AiCoachingSession> findByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<AiCoachingSession> findFirstByTypingSessionIdOrderByCreatedAtDesc(Long typingSessionId);

    long countByUserId(Long userId);
}
