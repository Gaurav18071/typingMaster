package com.flapboard.dto.response;

import java.time.Instant;

public class TypingSessionResponse {

    private Long id;
    private Long userId;
    private String mode;
    private Double durationSeconds;
    private Integer wpm;
    private Integer rawWpm;
    private Double accuracy;
    private Integer cpm;
    private Integer totalCharacters;
    private Integer correctCharacters;
    private Integer incorrectCharacters;
    private Integer correctedErrors;
    private Integer uncorrectedErrors;
    private Integer backspaceCount;
    private Instant completedAt;

    public TypingSessionResponse() {
    }

    public TypingSessionResponse(Long id, Long userId, String mode, Double durationSeconds, Integer wpm,
                                 Integer rawWpm, Double accuracy, Integer cpm, Integer totalCharacters,
                                 Integer correctCharacters, Integer incorrectCharacters, Integer correctedErrors,
                                 Integer uncorrectedErrors, Integer backspaceCount, Instant completedAt) {
        this.id = id;
        this.userId = userId;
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
        this.completedAt = completedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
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
