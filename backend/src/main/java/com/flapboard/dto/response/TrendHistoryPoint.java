package com.flapboard.dto.response;

import java.time.Instant;

public class TrendHistoryPoint {

    private int testIndex;
    private Long sessionId;
    private Integer wpm;
    private Integer rawWpm;
    private Double accuracy;
    private Double durationSeconds;
    private String mode;
    private Instant completedAt;

    public TrendHistoryPoint() {
    }

    public TrendHistoryPoint(int testIndex, Long sessionId, Integer wpm, Integer rawWpm,
                             Double accuracy, Double durationSeconds, String mode, Instant completedAt) {
        this.testIndex = testIndex;
        this.sessionId = sessionId;
        this.wpm = wpm;
        this.rawWpm = rawWpm;
        this.accuracy = accuracy;
        this.durationSeconds = durationSeconds;
        this.mode = mode;
        this.completedAt = completedAt;
    }

    public int getTestIndex() {
        return testIndex;
    }

    public void setTestIndex(int testIndex) {
        this.testIndex = testIndex;
    }

    public Long getSessionId() {
        return sessionId;
    }

    public void setSessionId(Long sessionId) {
        this.sessionId = sessionId;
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

    public Double getDurationSeconds() {
        return durationSeconds;
    }

    public void setDurationSeconds(Double durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public String getMode() {
        return mode;
    }

    public void setMode(String mode) {
        this.mode = mode;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
