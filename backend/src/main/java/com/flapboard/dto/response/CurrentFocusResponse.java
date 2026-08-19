package com.flapboard.dto.response;

import java.time.Instant;
import java.util.List;

public class CurrentFocusResponse {

    private Long skillId;
    private String primaryTarget;
    private String category;
    private Integer difficultyLevel;
    private String levelName;
    private Double masteryScore;
    private String status; // DETECTED, PRACTICING, IMPROVING, NEAR_MASTERY, MASTERED
    private Double targetAccuracy;
    private String reason;
    private Integer estimatedDurationSeconds;
    private List<String> secondaryTargets;
    private boolean isSpacedReview;
    private Instant lastPracticedAt;

    public CurrentFocusResponse() {
    }

    public CurrentFocusResponse(Long skillId, String primaryTarget, String category, Integer difficultyLevel,
                                String levelName, Double masteryScore, String status, Double targetAccuracy,
                                String reason, Integer estimatedDurationSeconds, List<String> secondaryTargets,
                                boolean isSpacedReview, Instant lastPracticedAt) {
        this.skillId = skillId;
        this.primaryTarget = primaryTarget;
        this.category = category;
        this.difficultyLevel = difficultyLevel;
        this.levelName = levelName;
        this.masteryScore = masteryScore;
        this.status = status;
        this.targetAccuracy = targetAccuracy;
        this.reason = reason;
        this.estimatedDurationSeconds = estimatedDurationSeconds;
        this.secondaryTargets = secondaryTargets;
        this.isSpacedReview = isSpacedReview;
        this.lastPracticedAt = lastPracticedAt;
    }

    public Long getSkillId() {
        return skillId;
    }

    public void setSkillId(Long skillId) {
        this.skillId = skillId;
    }

    public String getPrimaryTarget() {
        return primaryTarget;
    }

    public void setPrimaryTarget(String primaryTarget) {
        this.primaryTarget = primaryTarget;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(Integer difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public String getLevelName() {
        return levelName;
    }

    public void setLevelName(String levelName) {
        this.levelName = levelName;
    }

    public Double getMasteryScore() {
        return masteryScore;
    }

    public void setMasteryScore(Double masteryScore) {
        this.masteryScore = masteryScore;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getTargetAccuracy() {
        return targetAccuracy;
    }

    public void setTargetAccuracy(Double targetAccuracy) {
        this.targetAccuracy = targetAccuracy;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Integer getEstimatedDurationSeconds() {
        return estimatedDurationSeconds;
    }

    public void setEstimatedDurationSeconds(Integer estimatedDurationSeconds) {
        this.estimatedDurationSeconds = estimatedDurationSeconds;
    }

    public List<String> getSecondaryTargets() {
        return secondaryTargets;
    }

    public void setSecondaryTargets(List<String> secondaryTargets) {
        this.secondaryTargets = secondaryTargets;
    }

    public boolean isSpacedReview() {
        return isSpacedReview;
    }

    public void setSpacedReview(boolean spacedReview) {
        isSpacedReview = spacedReview;
    }

    public Instant getLastPracticedAt() {
        return lastPracticedAt;
    }

    public void setLastPracticedAt(Instant lastPracticedAt) {
        this.lastPracticedAt = lastPracticedAt;
    }
}
