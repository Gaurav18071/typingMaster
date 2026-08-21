package com.flapboard.repository;

import com.flapboard.entity.TypingSession;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Repository
public interface TypingSessionRepository extends JpaRepository<TypingSession, Long> {

    List<TypingSession> findByUserIdOrderByCompletedAtDesc(Long userId);

    Page<TypingSession> findByUserIdOrderByCompletedAtDesc(Long userId, Pageable pageable);

    Optional<TypingSession> findByIdAndUserId(Long id, Long userId);

    @Query("SELECT MAX(ts.wpm) FROM TypingSession ts WHERE ts.user.id = :userId")
    Integer findMaxWpmByUserId(@Param("userId") Long userId);

    @Query("SELECT MAX(ts.rawWpm) FROM TypingSession ts WHERE ts.user.id = :userId")
    Integer findMaxRawWpmByUserId(@Param("userId") Long userId);

    @Query("SELECT AVG(ts.wpm) FROM TypingSession ts WHERE ts.user.id = :userId")
    Double findAvgWpmByUserId(@Param("userId") Long userId);

    @Query("SELECT AVG(ts.rawWpm) FROM TypingSession ts WHERE ts.user.id = :userId")
    Double findAvgRawWpmByUserId(@Param("userId") Long userId);

    @Query("SELECT AVG(ts.accuracy) FROM TypingSession ts WHERE ts.user.id = :userId")
    Double findAvgAccuracyByUserId(@Param("userId") Long userId);

    @Query("SELECT MAX(ts.accuracy) FROM TypingSession ts WHERE ts.user.id = :userId")
    Double findMaxAccuracyByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(ts) FROM TypingSession ts WHERE ts.user.id = :userId")
    Long countByUserId(@Param("userId") Long userId);

    @Query("SELECT SUM(ts.durationSeconds) FROM TypingSession ts WHERE ts.user.id = :userId")
    Double sumDurationSecondsByUserId(@Param("userId") Long userId);

    @Query("SELECT SUM(ts.totalCharacters) FROM TypingSession ts WHERE ts.user.id = :userId")
    Long sumTotalCharactersByUserId(@Param("userId") Long userId);

    @Query("SELECT SUM(ts.incorrectCharacters) FROM TypingSession ts WHERE ts.user.id = :userId")
    Long sumIncorrectCharactersByUserId(@Param("userId") Long userId);

    Optional<TypingSession> findFirstByUserIdOrderByCompletedAtDesc(Long userId);

    List<TypingSession> findTop2ByUserIdOrderByCompletedAtDesc(Long userId);

    List<TypingSession> findTop30ByUserIdOrderByCompletedAtAsc(Long userId);

    List<TypingSession> findTop50ByUserIdOrderByCompletedAtDesc(Long userId);

    List<TypingSession> findTop100ByUserIdOrderByCompletedAtDesc(Long userId);

    Optional<TypingSession> findFirstByUserIdOrderByWpmDesc(Long userId);

    Optional<TypingSession> findFirstByUserIdOrderByAccuracyDesc(Long userId);

    Optional<TypingSession> findFirstByUserIdOrderByCpmDesc(Long userId);

    Optional<TypingSession> findFirstByUserIdOrderByDurationSecondsDesc(Long userId);

    @Query("SELECT COUNT(ts) FROM TypingSession ts WHERE ts.user.id = :userId AND ts.completedAt >= :after")
    Long countByUserIdAndCompletedAtAfter(@Param("userId") Long userId, @Param("after") Instant after);

    @Query("SELECT AVG(ts.wpm) FROM TypingSession ts WHERE ts.user.id = :userId AND ts.completedAt >= :after")
    Double findAvgWpmByUserIdAndCompletedAtAfter(@Param("userId") Long userId, @Param("after") Instant after);
}
