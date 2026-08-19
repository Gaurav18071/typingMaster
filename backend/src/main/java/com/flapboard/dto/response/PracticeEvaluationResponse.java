package com.flapboard.dto.response;

public class PracticeEvaluationResponse {

    private Long sessionId;
    private String target;
    private Double previousMastery;
    private Double newMastery;
    private Double masteryDelta;
    private String status;
    private Integer previousLevel;
    private Integer newLevel;
    private Integer levelChange; // -1, 0, +1
    private String evaluationMessage;
    private String nextRecommendation;
    private Boolean isMastered;

    public PracticeEvaluationResponse() {
    }

    public PracticeEvaluationResponse(Long sessionId, String target, Double previousMastery,
                                      Double newMastery, Double masteryDelta, String status,
                                      Integer previousLevel, Integer newLevel, Integer levelChange,
                                      String evaluationMessage, String nextRecommendation, Boolean isMastered) {
        this.sessionId = sessionId;
        this.target = target;
        this.previousMastery = previousMastery;
        this.newMastery = newMastery;
        this.masteryDelta = masteryDelta;
        this.status = status;
        this.previousLevel = previousLevel;
        this.newLevel = newLevel;
        this.levelChange = levelChange;
        this.evaluationMessage = evaluationMessage;
        this.nextRecommendation = nextRecommendation;
        this.isMastered = isMastered;
    }

    public Long getSessionId() {
        return sessionId;
    }

    public void setSessionId(Long sessionId) {
        this.sessionId = sessionId;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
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

    public Double getMasteryDelta() {
        return masteryDelta;
    }

    public void setMasteryDelta(Double masteryDelta) {
        this.masteryDelta = masteryDelta;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getPreviousLevel() {
        return previousLevel;
    }

    public void setPreviousLevel(Integer previousLevel) {
        this.previousLevel = previousLevel;
    }

    public Integer getNewLevel() {
        return newLevel;
    }

    public void setNewLevel(Integer newLevel) {
        this.newLevel = newLevel;
    }

    public Integer getLevelChange() {
        return levelChange;
    }

    public void setLevelChange(Integer levelChange) {
        this.levelChange = levelChange;
    }

    public String getExplanation() {
        return evaluationMessage;
    }

    public String getEvaluationMessage() {
        return evaluationMessage;
    }

    public void setEvaluationMessage(String evaluationMessage) {
        this.evaluationMessage = evaluationMessage;
    }

    public String getNextRecommendation() {
        return nextRecommendation;
    }

    public void setNextRecommendation(String nextRecommendation) {
        this.nextRecommendation = nextRecommendation;
    }

    public Boolean getIsMastered() {
        return isMastered;
    }

    public void setIsMastered(Boolean mastered) {
        isMastered = mastered;
    }
}
