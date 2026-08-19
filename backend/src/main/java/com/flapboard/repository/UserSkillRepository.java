package com.flapboard.repository;

import com.flapboard.entity.UserSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserSkillRepository extends JpaRepository<UserSkill, Long> {

    List<UserSkill> findByUserIdOrderByMasteryScoreAsc(Long userId);

    List<UserSkill> findByUserIdAndStatusOrderByMasteryScoreAsc(Long userId, String status);

    Optional<UserSkill> findByUserIdAndTarget(Long userId, String target);

    @Query("SELECT us FROM UserSkill us WHERE us.user.id = :userId AND us.status = 'MASTERED' AND us.nextReviewAt IS NOT NULL AND us.nextReviewAt <= :now ORDER BY us.nextReviewAt ASC")
    List<UserSkill> findDueReviewsByUserId(@Param("userId") Long userId, @Param("now") Instant now);

    @Query("SELECT us FROM UserSkill us WHERE us.user.id = :userId AND us.status != 'MASTERED' ORDER BY us.masteryScore ASC")
    List<UserSkill> findUnmasteredSkillsByUserId(@Param("userId") Long userId);
}
