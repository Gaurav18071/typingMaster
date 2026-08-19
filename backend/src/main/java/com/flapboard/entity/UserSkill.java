package com.flapboard.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "user_skills", indexes = {
    @Index(name = "idx_user_skills_user_id", columnList = "user_id"),
    @Index(name = "idx_user_skills_user_status", columnList = "user_id, status"),
    @Index(name = "idx_user_skills_user_review", columnList = "user_id, next_review_at")
}, uniqueConstraints = {
    @UniqueConstraint(name = "uq_user_skills_user_target", columnNames = {"user_id", "target"})
})
public class UserSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "target", nullable = false, length = 50)
    private String target;

    @Column(name = "skill_category", nullable = false, length = 50)
    private String skillCategory;

    @Column(name = "level", nullable = false)
    private Integer level = 1; // 1 (Basic), 2 (Common Words), 3 (Phrases), 4 (Passages)

    @Column(name = "mastery_score", nullable = false)
    private Double masteryScore = 0.0; // 0.0 to 100.0

    @Column(name = "status", nullable = false, length = 30)
    private String status = "DETECTED"; // DETECTED, PRACTICING, IMPROVING, NEAR_MASTERY, MASTERED

    @Column(name = "consecutive_successes", nullable = false)
    private Integer consecutiveSuccesses = 0;

    @Column(name = "consecutive_failures", nullable = false)
    private Integer consecutiveFailures = 0;

    @Column(name = "total_practice_count", nullable = false)
    private Integer totalPracticeCount = 0;

    @Column(name = "last_accuracy")
    private Double lastAccuracy;

    @Column(name = "last_wpm")
    private Integer lastWpm;

    @Column(name = "last_practiced_at")
    private Instant lastPracticedAt;

    @Column(name = "next_review_at")
    private Instant nextReviewAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public UserSkill() {
    }

    public UserSkill(User user, String target, String skillCategory, Integer level, Double masteryScore, String status) {
        this.user = user;
        this.target = target;
        this.skillCategory = skillCategory;
        this.level = level != null ? level : 1;
        this.masteryScore = masteryScore != null ? masteryScore : 0.0;
        this.status = status != null ? status : "DETECTED";
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) this.createdAt = Instant.now();
        if (this.updatedAt == null) this.updatedAt = Instant.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = Instant.now();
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

    public Integer getConsecutiveSuccesses() {
        return consecutiveSuccesses;
    }

    public void setConsecutiveSuccesses(Integer consecutiveSuccesses) {
        this.consecutiveSuccesses = consecutiveSuccesses;
    }

    public Integer getConsecutiveFailures() {
        return consecutiveFailures;
    }

    public void setConsecutiveFailures(Integer consecutiveFailures) {
        this.consecutiveFailures = consecutiveFailures;
    }

    public Integer getTotalPracticeCount() {
        return totalPracticeCount;
    }

    public void setTotalPracticeCount(Integer totalPracticeCount) {
        this.totalPracticeCount = totalPracticeCount;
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

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
