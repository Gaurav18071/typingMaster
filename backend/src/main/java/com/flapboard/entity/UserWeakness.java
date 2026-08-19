package com.flapboard.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "user_weaknesses", indexes = {
    @Index(name = "idx_user_weaknesses_user_id", columnList = "user_id"),
    @Index(name = "idx_user_weaknesses_target", columnList = "target"),
    @Index(name = "idx_user_weaknesses_user_target", columnList = "user_id, target, recorded_at DESC")
})
public class UserWeakness {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id")
    private TypingSession session;

    @Column(name = "target", nullable = false, length = 50)
    private String target;

    @Column(name = "category", nullable = false, length = 50)
    private String category;

    @Column(name = "error_rate", nullable = false)
    private Double errorRate;

    @Column(name = "status", nullable = false, length = 30)
    private String status = "NEEDS_PRACTICE"; // NEEDS_PRACTICE, IMPROVING, RESOLVED, PERSISTENT

    @Column(name = "is_practice", nullable = false)
    private Boolean isPractice = false;

    @Column(name = "recorded_at", nullable = false)
    private Instant recordedAt;

    public UserWeakness() {
    }

    public UserWeakness(User user, TypingSession session, String target, String category,
                        Double errorRate, String status, Boolean isPractice, Instant recordedAt) {
        this.user = user;
        this.session = session;
        this.target = target;
        this.category = category;
        this.errorRate = errorRate;
        this.status = status != null ? status : "NEEDS_PRACTICE";
        this.isPractice = isPractice != null ? isPractice : false;
        this.recordedAt = recordedAt != null ? recordedAt : Instant.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.recordedAt == null) {
            this.recordedAt = Instant.now();
        }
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

    public TypingSession getSession() {
        return session;
    }

    public void setSession(TypingSession session) {
        this.session = session;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getErrorRate() {
        return errorRate;
    }

    public void setErrorRate(Double errorRate) {
        this.errorRate = errorRate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Boolean getIsPractice() {
        return isPractice;
    }

    public void setIsPractice(Boolean practice) {
        isPractice = practice;
    }

    public Instant getRecordedAt() {
        return recordedAt;
    }

    public void setRecordedAt(Instant recordedAt) {
        this.recordedAt = recordedAt;
    }
}
