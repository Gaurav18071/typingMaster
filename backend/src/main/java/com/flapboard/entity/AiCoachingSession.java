package com.flapboard.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "ai_coaching_sessions", indexes = {
    @Index(name = "idx_ai_coaching_user", columnList = "user_id"),
    @Index(name = "idx_ai_coaching_session", columnList = "typing_session_id"),
    @Index(name = "idx_ai_coaching_created", columnList = "created_at")
})
public class AiCoachingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "typing_session_id")
    private TypingSession typingSession;

    @Column(name = "summary", nullable = false, length = 1000)
    private String summary;

    @Column(name = "recommended_difficulty", nullable = false, length = 20)
    private String recommendedDifficulty;

    @Column(name = "practice_focus", nullable = false, length = 255)
    private String practiceFocus;

    @Column(name = "next_session_goal", nullable = false, length = 500)
    private String nextSessionGoal;

    @Column(name = "provider", nullable = false, length = 50)
    private String provider;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    public AiCoachingSession() {
    }

    public AiCoachingSession(User user,
                             TypingSession typingSession,
                             String summary,
                             String recommendedDifficulty,
                             String practiceFocus,
                             String nextSessionGoal,
                             String provider) {
        this.user = user;
        this.typingSession = typingSession;
        this.summary = summary;
        this.recommendedDifficulty = recommendedDifficulty;
        this.practiceFocus = practiceFocus;
        this.nextSessionGoal = nextSessionGoal;
        this.provider = provider;
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = Instant.now();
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

    public TypingSession getTypingSession() {
        return typingSession;
    }

    public void setTypingSession(TypingSession typingSession) {
        this.typingSession = typingSession;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getRecommendedDifficulty() {
        return recommendedDifficulty;
    }

    public void setRecommendedDifficulty(String recommendedDifficulty) {
        this.recommendedDifficulty = recommendedDifficulty;
    }

    public String getPracticeFocus() {
        return practiceFocus;
    }

    public void setPracticeFocus(String practiceFocus) {
        this.practiceFocus = practiceFocus;
    }

    public String getNextSessionGoal() {
        return nextSessionGoal;
    }

    public void setNextSessionGoal(String nextSessionGoal) {
        this.nextSessionGoal = nextSessionGoal;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
