package com.flapboard.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public class CreateTypingSessionRequest {

    @NotBlank(message = "Mode is required")
    private String mode;

    @NotNull(message = "Duration is required")
    @DecimalMin(value = "0.1", message = "Duration must be positive")
    private Double durationSeconds;

    @NotNull(message = "WPM is required")
    @Min(value = 0, message = "WPM cannot be negative")
    private Integer wpm;

    @NotNull(message = "Raw WPM is required")
    @Min(value = 0, message = "Raw WPM cannot be negative")
    private Integer rawWpm;

    @NotNull(message = "Accuracy is required")
    private Double accuracy;

    @NotNull(message = "CPM is required")
    @Min(value = 0, message = "CPM cannot be negative")
    private Integer cpm;

    @NotNull(message = "Total characters is required")
    @Min(value = 0, message = "Total characters cannot be negative")
    private Integer totalCharacters;

    @NotNull(message = "Correct characters is required")
    @Min(value = 0, message = "Correct characters cannot be negative")
    private Integer correctCharacters;

    @NotNull(message = "Incorrect characters is required")
    @Min(value = 0, message = "Incorrect characters cannot be negative")
    private Integer incorrectCharacters;

    private Integer correctedErrors = 0;
    private Integer uncorrectedErrors = 0;
    private Integer backspaceCount = 0;
    private Instant completedAt;
    private java.util.List<SaveWeaknessDto> weaknesses;
    private Boolean isPractice = false;
    private String practiceTarget;

    public CreateTypingSessionRequest() {
    }

    public CreateTypingSessionRequest(String mode, Double durationSeconds, Integer wpm, Integer rawWpm,
                                      Double accuracy, Integer cpm, Integer totalCharacters,
                                      Integer correctCharacters, Integer incorrectCharacters,
                                      Integer correctedErrors, Integer uncorrectedErrors, Integer backspaceCount) {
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
        return correctedErrors != null ? correctedErrors : 0;
    }

    public void setCorrectedErrors(Integer correctedErrors) {
        this.correctedErrors = correctedErrors;
    }

    public Integer getUncorrectedErrors() {
        return uncorrectedErrors != null ? uncorrectedErrors : 0;
    }

    public void setUncorrectedErrors(Integer uncorrectedErrors) {
        this.uncorrectedErrors = uncorrectedErrors;
    }

    public Integer getBackspaceCount() {
        return backspaceCount != null ? backspaceCount : 0;
    }

    public void setBackspaceCount(Integer backspaceCount) {
        this.backspaceCount = backspaceCount;
    }

    public Instant getCompletedAt() {
        return completedAt != null ? completedAt : Instant.now();
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }

    public java.util.List<SaveWeaknessDto> getWeaknesses() {
        return weaknesses;
    }

    public void setWeaknesses(java.util.List<SaveWeaknessDto> weaknesses) {
        this.weaknesses = weaknesses;
    }

    public Boolean getIsPractice() {
        return isPractice != null ? isPractice : false;
    }

    public void setIsPractice(Boolean practice) {
        isPractice = practice;
    }

    public String getPracticeTarget() {
        return practiceTarget;
    }

    public void setPracticeTarget(String practiceTarget) {
        this.practiceTarget = practiceTarget;
    }
}
