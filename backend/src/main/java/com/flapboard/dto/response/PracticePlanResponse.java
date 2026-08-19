package com.flapboard.dto.response;

import java.util.List;

public class PracticePlanResponse {

    private Long skillId;
    private String primaryTarget;
    private List<String> secondaryTargets;
    private Integer difficultyLevel;
    private String levelName;
    private String practiceMode;
    private String promptText;
    private Double targetAccuracy;
    private Double currentMastery;
    private String reason;
    private Integer durationEstimateSeconds;
    private String category;

    public PracticePlanResponse() {
    }

    public PracticePlanResponse(Long skillId, String primaryTarget, List<String> secondaryTargets,
                                Integer difficultyLevel, String levelName, String practiceMode,
                                String promptText, Double targetAccuracy, Double currentMastery,
                                String reason, Integer durationEstimateSeconds, String category) {
        this.skillId = skillId;
        this.primaryTarget = primaryTarget;
        this.secondaryTargets = secondaryTargets;
        this.difficultyLevel = difficultyLevel;
        this.levelName = levelName;
        this.practiceMode = practiceMode;
        this.promptText = promptText;
        this.targetAccuracy = targetAccuracy;
        this.currentMastery = currentMastery;
        this.reason = reason;
        this.durationEstimateSeconds = durationEstimateSeconds;
        this.category = category;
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

    public List<String> getSecondaryTargets() {
        return secondaryTargets;
    }

    public void setSecondaryTargets(List<String> secondaryTargets) {
        this.secondaryTargets = secondaryTargets;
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

    public String getPracticeMode() {
        return practiceMode;
    }

    public void setPracticeMode(String practiceMode) {
        this.practiceMode = practiceMode;
    }

    public String getPromptText() {
        return promptText;
    }

    public void setPromptText(String promptText) {
        this.promptText = promptText;
    }

    public Double getTargetAccuracy() {
        return targetAccuracy;
    }

    public void setTargetAccuracy(Double targetAccuracy) {
        this.targetAccuracy = targetAccuracy;
    }

    public Double getCurrentMastery() {
        return currentMastery;
    }

    public void setCurrentMastery(Double currentMastery) {
        this.currentMastery = currentMastery;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Integer getDurationEstimateSeconds() {
        return durationEstimateSeconds;
    }

    public void setDurationEstimateSeconds(Integer durationEstimateSeconds) {
        this.durationEstimateSeconds = durationEstimateSeconds;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
