package com.flapboard.repository;

import com.flapboard.entity.UserWeakness;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserWeaknessRepository extends JpaRepository<UserWeakness, Long> {

    List<UserWeakness> findByUserIdOrderByRecordedAtDesc(Long userId);

    List<UserWeakness> findByUserIdAndIsPracticeOrderByRecordedAtDesc(Long userId, Boolean isPractice);

    List<UserWeakness> findByUserIdAndTargetOrderByRecordedAtDesc(Long userId, String target);

    @Query("SELECT DISTINCT uw.target FROM UserWeakness uw WHERE uw.user.id = :userId")
    List<String> findDistinctTargetsByUserId(@Param("userId") Long userId);

    @Query("SELECT uw FROM UserWeakness uw WHERE uw.user.id = :userId AND uw.isPractice = false ORDER BY uw.recordedAt DESC")
    List<UserWeakness> findTestWeaknessesByUserId(@Param("userId") Long userId);
}
