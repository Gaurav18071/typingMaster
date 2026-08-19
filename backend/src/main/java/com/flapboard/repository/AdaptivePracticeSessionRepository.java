package com.flapboard.repository;

import com.flapboard.entity.AdaptivePracticeSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdaptivePracticeSessionRepository extends JpaRepository<AdaptivePracticeSession, Long> {

    List<AdaptivePracticeSession> findTop20ByUserIdOrderByCreatedAtDesc(Long userId);

    List<AdaptivePracticeSession> findByUserIdAndPrimaryTargetOrderByCreatedAtDesc(Long userId, String primaryTarget);
}
