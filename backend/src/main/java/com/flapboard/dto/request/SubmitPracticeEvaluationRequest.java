package com.flapboard.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class SubmitPracticeEvaluationRequest {

    @NotBlank(message = "Target is required")
    private String target;

    @NotNull(message = "Difficulty level is required")
    @Min(value = 1, message = "Difficulty level must be between 1 and 4")
    private Integer difficultyLevel;

    @NotNull(message = "Accuracy is required")
    private Double accuracy;

    @NotNull(message = "WPM is required")
    @Min(value = 0, message = "WPM cannot be negative")
    private Integer wpm;

    @NotNull(message = "Duration is required")
    @DecimalMin(value = "0.1", message = "Duration must be positive")
    private Double durationSeconds;

    private Integer errors = 0;
    private Integer backspaceCount = 0;
    private String promptText;

    public SubmitPracticeEvaluationRequest() {
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public Integer getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(Integer difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public Double getAccuracy() {
        return accuracy;
    }

    public void setAccuracy(Double accuracy) {
        this.accuracy = accuracy;
    }

    public Integer getWpm() {
        return wpm;
    }

    public void setWpm(Integer wpm) {
        this.wpm = wpm;
    }

    public Double getDurationSeconds() {
        return durationSeconds;
    }

    public void setDurationSeconds(Double durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public Integer getErrors() {
        return errors != null ? errors : 0;
    }

    public void setErrors(Integer errors) {
        this.errors = errors;
    }

    public Integer getBackspaceCount() {
        return backspaceCount != null ? backspaceCount : 0;
    }

    public void setBackspaceCount(Integer backspaceCount) {
        this.backspaceCount = backspaceCount;
    }

    public String getPromptText() {
        return promptText;
    }

    public void setPromptText(String promptText) {
        this.promptText = promptText;
    }
}
