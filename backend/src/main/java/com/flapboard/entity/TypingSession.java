package com.flapboard.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "typing_sessions", indexes = {
    @Index(name = "idx_typing_sessions_user_id", columnList = "user_id"),
    @Index(name = "idx_typing_sessions_completed_at", columnList = "completed_at"),
    @Index(name = "idx_typing_sessions_user_completed", columnList = "user_id, completed_at DESC")
})
public class TypingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "mode", nullable = false, length = 50)
    private String mode;

    @Column(name = "duration_seconds", nullable = false)
    private Double durationSeconds;

    @Column(name = "wpm", nullable = false)
    private Integer wpm;

    @Column(name = "raw_wpm", nullable = false)
    private Integer rawWpm;

    @Column(name = "accuracy", nullable = false)
    private Double accuracy;

    @Column(name = "cpm", nullable = false)
    private Integer cpm;

    @Column(name = "total_characters", nullable = false)
    private Integer totalCharacters;

    @Column(name = "correct_characters", nullable = false)
    private Integer correctCharacters;

    @Column(name = "incorrect_characters", nullable = false)
    private Integer incorrectCharacters;

    @Column(name = "corrected_errors", nullable = false)
    private Integer correctedErrors;

    @Column(name = "uncorrected_errors", nullable = false)
    private Integer uncorrectedErrors;

    @Column(name = "backspace_count", nullable = false)
    private Integer backspaceCount;

    @Column(name = "completed_at", nullable = false)
    private Instant completedAt;

    public TypingSession() {
    }

    public TypingSession(User user, String mode, Double durationSeconds, Integer wpm, Integer rawWpm,
                         Double accuracy, Integer cpm, Integer totalCharacters, Integer correctCharacters,
                         Integer incorrectCharacters, Integer correctedErrors, Integer uncorrectedErrors,
                         Integer backspaceCount, Instant completedAt) {
        this.user = user;
        this.mode = mode;
        this.durationSeconds = durationSeconds;
        this.wpm = wpm;
        this.rawWpm = rawWpm;
        this.accuracy = accuracy;
        this.cpm = cpm;
        this.totalCharacters = totalCharacters;
        this.correctCharacters = correctCharacters;
        this.incorrectCharacters = incorrectCharacters;
        this.correctedErrors = correctedErrors;
        this.uncorrectedErrors = uncorrectedErrors;
        this.backspaceCount = backspaceCount;
        this.completedAt = completedAt != null ? completedAt : Instant.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.completedAt == null) {
            this.completedAt = Instant.now();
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

    public String getMode() {
        return mode;
    }

    public void setMode(String mode) {
        this.mode = mode;
    }

    public Double getDurationSeconds() {
        return durationSeconds;
    }

    public void setDurationSeconds(Double durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public Integer getWpm() {
        return wpm;
    }

    public void setWpm(Integer wpm) {
        this.wpm = wpm;
    }

    public Integer getRawWpm() {
        return rawWpm;
    }

    public void setRawWpm(Integer rawWpm) {
        this.rawWpm = rawWpm;
    }

    public Double getAccuracy() {
        return accuracy;
    }

    public void setAccuracy(Double accuracy) {
        this.accuracy = accuracy;
    }

    public Integer getCpm() {
        return cpm;
    }

    public void setCpm(Integer cpm) {
        this.cpm = cpm;
    }

    public Integer getTotalCharacters() {
        return totalCharacters;
    }

    public void setTotalCharacters(Integer totalCharacters) {
        this.totalCharacters = totalCharacters;
    }

    public Integer getCorrectCharacters() {
        return correctCharacters;
    }

    public void setCorrectCharacters(Integer correctCharacters) {
        this.correctCharacters = correctCharacters;
    }

    public Integer getIncorrectCharacters() {
        return incorrectCharacters;
    }

    public void setIncorrectCharacters(Integer incorrectCharacters) {
        this.incorrectCharacters = incorrectCharacters;
    }

    public Integer getCorrectedErrors() {
        return correctedErrors;
    }

    public void setCorrectedErrors(Integer correctedErrors) {
        this.correctedErrors = correctedErrors;
    }

    public Integer getUncorrectedErrors() {
        return uncorrectedErrors;
    }

    public void setUncorrectedErrors(Integer uncorrectedErrors) {
        this.uncorrectedErrors = uncorrectedErrors;
    }

    public Integer getBackspaceCount() {
        return backspaceCount;
    }

    public void setBackspaceCount(Integer backspaceCount) {
        this.backspaceCount = backspaceCount;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
