package com.flapboard.dto.response;

import java.time.Instant;

public class SessionComparisonResponse {

    private boolean hasComparison;
    private Long currentSessionId;
    private Integer currentWpm;
    private Double currentAccuracy;
    private Integer currentErrors;
    private String currentMode;
    private Instant currentCompletedAt;

    private Long previousSessionId;
    private Integer previousWpm;
    private Double previousAccuracy;
    private Integer previousErrors;
    private String previousMode;
    private Instant previousCompletedAt;

    private Integer wpmDelta;
    private Double wpmPercentDelta;
    private Double accuracyDelta;
    private Integer errorDelta;
    private Double errorPercentReduction;
    private String comparisonInsight;
    private String sessionQuality; // EXCELLENT, GOOD, INCONSISTENT, ACCURACY_PROBLEM, SPEED_PROBLEM

    public SessionComparisonResponse() {
    }

    public static SessionComparisonResponse empty() {
        SessionComparisonResponse res = new SessionComparisonResponse();
        res.setHasComparison(false);
        res.setComparisonInsight("Complete at least 2 typing tests to view session-over-session comparisons.");
        return res;
    }

    public boolean isHasComparison() {
        return hasComparison;
    }

    public void setHasComparison(boolean hasComparison) {
        this.hasComparison = hasComparison;
    }

    public Long getCurrentSessionId() {
        return currentSessionId;
    }

    public void setCurrentSessionId(Long currentSessionId) {
        this.currentSessionId = currentSessionId;
    }

    public Integer getCurrentWpm() {
        return currentWpm;
    }

    public void setCurrentWpm(Integer currentWpm) {
        this.currentWpm = currentWpm;
    }

    public Double getCurrentAccuracy() {
        return currentAccuracy;
    }

    public void setCurrentAccuracy(Double currentAccuracy) {
        this.currentAccuracy = currentAccuracy;
    }

    public Integer getCurrentErrors() {
        return currentErrors;
    }

    public void setCurrentErrors(Integer currentErrors) {
        this.currentErrors = currentErrors;
    }

    public String getCurrentMode() {
        return currentMode;
    }

    public void setCurrentMode(String currentMode) {
        this.currentMode = currentMode;
    }

    public Instant getCurrentCompletedAt() {
        return currentCompletedAt;
    }

    public void setCurrentCompletedAt(Instant currentCompletedAt) {
        this.currentCompletedAt = currentCompletedAt;
    }

    public Long getPreviousSessionId() {
        return previousSessionId;
    }

    public void setPreviousSessionId(Long previousSessionId) {
        this.previousSessionId = previousSessionId;
    }

    public Integer getPreviousWpm() {
        return previousWpm;
    }

    public void setPreviousWpm(Integer previousWpm) {
        this.previousWpm = previousWpm;
    }

    public Double getPreviousAccuracy() {
        return previousAccuracy;
    }

    public void setPreviousAccuracy(Double previousAccuracy) {
        this.previousAccuracy = previousAccuracy;
    }

    public Integer getPreviousErrors() {
        return previousErrors;
    }

    public void setPreviousErrors(Integer previousErrors) {
        this.previousErrors = previousErrors;
    }

    public String getPreviousMode() {
        return previousMode;
    }

    public void setPreviousMode(String previousMode) {
        this.previousMode = previousMode;
    }

    public Instant getPreviousCompletedAt() {
        return previousCompletedAt;
    }

    public void setPreviousCompletedAt(Instant previousCompletedAt) {
        this.previousCompletedAt = previousCompletedAt;
    }

    public Integer getWpmDelta() {
        return wpmDelta;
    }

    public void setWpmDelta(Integer wpmDelta) {
        this.wpmDelta = wpmDelta;
    }

    public Double getWpmPercentDelta() {
        return wpmPercentDelta;
    }

    public void setWpmPercentDelta(Double wpmPercentDelta) {
        this.wpmPercentDelta = wpmPercentDelta;
    }

    public Double getAccuracyDelta() {
        return accuracyDelta;
    }

    public void setAccuracyDelta(Double accuracyDelta) {
        this.accuracyDelta = accuracyDelta;
    }

    public Integer getErrorDelta() {
        return errorDelta;
    }

    public void setErrorDelta(Integer errorDelta) {
        this.errorDelta = errorDelta;
    }

    public Double getErrorPercentReduction() {
        return errorPercentReduction;
    }

    public void setErrorPercentReduction(Double errorPercentReduction) {
        this.errorPercentReduction = errorPercentReduction;
    }

    public String getComparisonInsight() {
        return comparisonInsight;
    }

    public void setComparisonInsight(String comparisonInsight) {
        this.comparisonInsight = comparisonInsight;
    }

    public String getSessionQuality() {
        return sessionQuality;
    }

    public void setSessionQuality(String sessionQuality) {
        this.sessionQuality = sessionQuality;
    }
}
