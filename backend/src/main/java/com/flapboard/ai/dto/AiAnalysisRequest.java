package com.flapboard.ai.dto;

import java.util.ArrayList;
import java.util.List;

public class AiAnalysisRequest {

    private Long sessionId;
    private String mode;
    private Double durationSeconds;
    private Integer wpm;
    private Integer rawWpm;
    private Double accuracy;
    private Integer cpm;
    private Integer totalCharacters;
    private Integer correctCharacters;
    private Integer incorrectCharacters;
    private Integer backspaceCount;
    private List<String> weakCharacters = new ArrayList<>();
    private List<String> weakWords = new ArrayList<>();
    private List<String> errorPatterns = new ArrayList<>();

    // Aggregated context populated by service
    private Double recentAvgWpm;
    private Double recentAvgAccuracy;
    private Long totalUserSessions;
    private Double consistencyScore;
    private Double improvementScore;
    private Integer streakDays;

    public AiAnalysisRequest() {
    }

    public Long getSessionId() {
        return sessionId;
    }

    public void setSessionId(Long sessionId) {
        this.sessionId = sessionId;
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

    public Integer getBackspaceCount() {
        return backspaceCount;
    }

    public void setBackspaceCount(Integer backspaceCount) {
        this.backspaceCount = backspaceCount;
    }

    public List<String> getWeakCharacters() {
        return weakCharacters;
    }

    public void setWeakCharacters(List<String> weakCharacters) {
        this.weakCharacters = weakCharacters;
    }

    public List<String> getWeakWords() {
        return weakWords;
    }

    public void setWeakWords(List<String> weakWords) {
        this.weakWords = weakWords;
    }

    public List<String> getErrorPatterns() {
        return errorPatterns;
    }

    public void setErrorPatterns(List<String> errorPatterns) {
        this.errorPatterns = errorPatterns;
    }

    public Double getRecentAvgWpm() {
        return recentAvgWpm;
    }

    public void setRecentAvgWpm(Double recentAvgWpm) {
        this.recentAvgWpm = recentAvgWpm;
    }

    public Double getRecentAvgAccuracy() {
        return recentAvgAccuracy;
    }

    public void setRecentAvgAccuracy(Double recentAvgAccuracy) {
        this.recentAvgAccuracy = recentAvgAccuracy;
    }

    public Long getTotalUserSessions() {
        return totalUserSessions;
    }

    public void setTotalUserSessions(Long totalUserSessions) {
        this.totalUserSessions = totalUserSessions;
    }

    public Double getConsistencyScore() {
        return consistencyScore;
    }

    public void setConsistencyScore(Double consistencyScore) {
        this.consistencyScore = consistencyScore;
    }

    public Double getImprovementScore() {
        return improvementScore;
    }

    public void setImprovementScore(Double improvementScore) {
        this.improvementScore = improvementScore;
    }

    public Integer getStreakDays() {
        return streakDays;
    }

    public void setStreakDays(Integer streakDays) {
        this.streakDays = streakDays;
    }
}
