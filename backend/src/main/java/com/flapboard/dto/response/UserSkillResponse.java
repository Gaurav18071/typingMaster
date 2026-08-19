package com.flapboard.dto.response;

import java.time.Instant;

public class UserSkillResponse {

    private Long id;
    private String target;
    private String skillCategory;
    private Integer level;
    private Double masteryScore;
    private String status;
    private Double lastAccuracy;
    private Integer lastWpm;
    private Integer totalPracticeCount;
    private Instant lastPracticedAt;
    private Instant nextReviewAt;

    public UserSkillResponse() {
    }

    public UserSkillResponse(Long id, String target, String skillCategory, Integer level,
                             Double masteryScore, String status, Double lastAccuracy,
                             Integer lastWpm, Integer totalPracticeCount,
                             Instant lastPracticedAt, Instant nextReviewAt) {
        this.id = id;
        this.target = target;
        this.skillCategory = skillCategory;
        this.level = level;
        this.masteryScore = masteryScore;
        this.status = status;
        this.lastAccuracy = lastAccuracy;
        this.lastWpm = lastWpm;
        this.totalPracticeCount = totalPracticeCount;
        this.lastPracticedAt = lastPracticedAt;
        this.nextReviewAt = nextReviewAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public String getSkillCategory() {
        return skillCategory;
    }

    public void setSkillCategory(String skillCategory) {
        this.skillCategory = skillCategory;
    }

    public Integer getLevel() {
        return level;
    }

    public void setLevel(Integer level) {
        this.level = level;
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

    public Double getLastAccuracy() {
        return lastAccuracy;
    }

    public void setLastAccuracy(Double lastAccuracy) {
        this.lastAccuracy = lastAccuracy;
    }

    public Integer getLastWpm() {
        return lastWpm;
    }

    public void setLastWpm(Integer lastWpm) {
        this.lastWpm = lastWpm;
    }

    public Integer getTotalPracticeCount() {
        return totalPracticeCount;
    }

    public void setTotalPracticeCount(Integer totalPracticeCount) {
        this.totalPracticeCount = totalPracticeCount;
    }

    public Instant getLastPracticedAt() {
        return lastPracticedAt;
    }

    public void setLastPracticedAt(Instant lastPracticedAt) {
        this.lastPracticedAt = lastPracticedAt;
    }

    public Instant getNextReviewAt() {
        return nextReviewAt;
    }

    public void setNextReviewAt(Instant nextReviewAt) {
        this.nextReviewAt = nextReviewAt;
    }
}
