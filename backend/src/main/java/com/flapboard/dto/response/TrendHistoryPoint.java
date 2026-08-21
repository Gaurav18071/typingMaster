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
    private Double movingAvg7Wpm;
    private Double movingAvg7Accuracy;
    private String sessionQuality; // EXCELLENT, GOOD, INCONSISTENT, ACCURACY_PROBLEM, SPEED_PROBLEM

    public TrendHistoryPoint() {
    }

    public TrendHistoryPoint(int testIndex, Long sessionId, Integer wpm, Integer rawWpm,
                             Double accuracy, Double durationSeconds, String mode, Instant completedAt) {
        this(testIndex, sessionId, wpm, rawWpm, accuracy, durationSeconds, mode, completedAt, null, null, null);
    }

    public TrendHistoryPoint(int testIndex, Long sessionId, Integer wpm, Integer rawWpm,
                             Double accuracy, Double durationSeconds, String mode, Instant completedAt,
                             Double movingAvg7Wpm, Double movingAvg7Accuracy, String sessionQuality) {
        this.testIndex = testIndex;
        this.sessionId = sessionId;
        this.wpm = wpm;
        this.rawWpm = rawWpm;
        this.accuracy = accuracy;
        this.durationSeconds = durationSeconds;
        this.mode = mode;
        this.completedAt = completedAt;
        this.movingAvg7Wpm = movingAvg7Wpm;
        this.movingAvg7Accuracy = movingAvg7Accuracy;
        this.sessionQuality = sessionQuality;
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

    public Double getMovingAvg7Wpm() {
        return movingAvg7Wpm;
    }

    public void setMovingAvg7Wpm(Double movingAvg7Wpm) {
        this.movingAvg7Wpm = movingAvg7Wpm;
    }

    public Double getMovingAvg7Accuracy() {
        return movingAvg7Accuracy;
    }

    public void setMovingAvg7Accuracy(Double movingAvg7Accuracy) {
        this.movingAvg7Accuracy = movingAvg7Accuracy;
    }

    public String getSessionQuality() {
        return sessionQuality;
    }

    public void setSessionQuality(String sessionQuality) {
        this.sessionQuality = sessionQuality;
    }
}
