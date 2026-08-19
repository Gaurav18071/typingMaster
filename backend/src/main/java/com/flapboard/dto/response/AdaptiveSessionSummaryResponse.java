package com.flapboard.dto.response;

import java.time.Instant;

public class AdaptiveSessionSummaryResponse {

    private Long id;
    private String primaryTarget;
    private Integer difficultyLevel;
    private Double targetAccuracy;
    private Double actualAccuracy;
    private Integer actualWpm;
    private Integer levelChange;
    private Double previousMastery;
    private Double newMastery;
    private String explanation;
    private Instant completedAt;

    public AdaptiveSessionSummaryResponse() {
    }

    public AdaptiveSessionSummaryResponse(Long id, String primaryTarget, Integer difficultyLevel,
                                          Double targetAccuracy, Double actualAccuracy, Integer actualWpm,
                                          Integer levelChange, Double previousMastery, Double newMastery,
                                          String explanation, Instant completedAt) {
        this.id = id;
        this.primaryTarget = primaryTarget;
        this.difficultyLevel = difficultyLevel;
        this.targetAccuracy = targetAccuracy;
        this.actualAccuracy = actualAccuracy;
        this.actualWpm = actualWpm;
        this.levelChange = levelChange;
        this.previousMastery = previousMastery;
        this.newMastery = newMastery;
        this.explanation = explanation;
        this.completedAt = completedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPrimaryTarget() {
        return primaryTarget;
    }

    public void setPrimaryTarget(String primaryTarget) {
        this.primaryTarget = primaryTarget;
    }

    public Integer getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(Integer difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public Double getTargetAccuracy() {
        return targetAccuracy;
    }

    public void setTargetAccuracy(Double targetAccuracy) {
        this.targetAccuracy = targetAccuracy;
    }

    public Double getActualAccuracy() {
        return actualAccuracy;
    }

    public void setActualAccuracy(Double actualAccuracy) {
        this.actualAccuracy = actualAccuracy;
    }

    public Integer getActualWpm() {
        return actualWpm;
    }

    public void setActualWpm(Integer actualWpm) {
        this.actualWpm = actualWpm;
    }

    public Integer getLevelChange() {
        return levelChange;
    }

    public void setLevelChange(Integer levelChange) {
        this.levelChange = levelChange;
    }

    public Double getPreviousMastery() {
        return previousMastery;
    }

    public void setPreviousMastery(Double previousMastery) {
        this.previousMastery = previousMastery;
    }

    public Double getNewMastery() {
        return newMastery;
    }

    public void setNewMastery(Double newMastery) {
        this.newMastery = newMastery;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
