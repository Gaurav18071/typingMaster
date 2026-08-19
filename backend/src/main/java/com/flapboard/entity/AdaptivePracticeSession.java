package com.flapboard.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "adaptive_practice_sessions", indexes = {
    @Index(name = "idx_adaptive_sessions_user_completed", columnList = "user_id, completed_at DESC")
})
public class AdaptivePracticeSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "skill_id")
    private UserSkill skill;

    @Column(name = "primary_target", nullable = false, length = 50)
    private String primaryTarget;

    @Column(name = "secondary_targets", length = 255)
    private String secondaryTargets;

    @Column(name = "difficulty_level", nullable = false)
    private Integer difficultyLevel = 1;

    @Column(name = "practice_mode", nullable = false, length = 50)
    private String practiceMode = "adaptive_drill";

    @Column(name = "prompt_text", nullable = false, columnDefinition = "TEXT")
    private String promptText;

    @Column(name = "target_accuracy", nullable = false)
    private Double targetAccuracy;

    @Column(name = "actual_accuracy")
    private Double actualAccuracy;

    @Column(name = "actual_wpm")
    private Integer actualWpm;

    @Column(name = "duration_seconds")
    private Double durationSeconds;

    @Column(name = "previous_mastery")
    private Double previousMastery;

    @Column(name = "new_mastery")
    private Double newMastery;

    @Column(name = "level_change")
    private Integer levelChange = 0; // -1, 0, +1

    @Column(name = "explanation", columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "completed_at")
    private Instant completedAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    public AdaptivePracticeSession() {
    }

    public AdaptivePracticeSession(User user, UserSkill skill, String primaryTarget, String secondaryTargets,
                                   Integer difficultyLevel, String practiceMode, String promptText,
                                   Double targetAccuracy, Double previousMastery, String explanation) {
        this.user = user;
        this.skill = skill;
        this.primaryTarget = primaryTarget;
        this.secondaryTargets = secondaryTargets;
        this.difficultyLevel = difficultyLevel;
        this.practiceMode = practiceMode;
        this.promptText = promptText;
        this.targetAccuracy = targetAccuracy;
        this.previousMastery = previousMastery;
        this.explanation = explanation;
        this.createdAt = Instant.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) this.createdAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public UserSkill getSkill() {
        return skill;
    }

    public void setSkill(UserSkill skill) {
        this.skill = skill;
    }

    public String getPrimaryTarget() {
        return primaryTarget;
    }

    public void setPrimaryTarget(String primaryTarget) {
        this.primaryTarget = primaryTarget;
    }

    public String getSecondaryTargets() {
        return secondaryTargets;
    }

    public void setSecondaryTargets(String secondaryTargets) {
        this.secondaryTargets = secondaryTargets;
    }

    public Integer getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(Integer difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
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

    public Double getDurationSeconds() {
        return durationSeconds;
    }

    public void setDurationSeconds(Double durationSeconds) {
        this.durationSeconds = durationSeconds;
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

    public Integer getLevelChange() {
        return levelChange;
    }

    public void setLevelChange(Integer levelChange) {
        this.levelChange = levelChange;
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

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
