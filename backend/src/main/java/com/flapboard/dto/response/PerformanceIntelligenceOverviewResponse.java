package com.flapboard.dto.response;

import java.time.Instant;

public class PerformanceIntelligenceOverviewResponse {

    private Integer bestWpm;
    private Integer medianWpm;
    private Double avgWpm;
    private Integer bestRawWpm;
    private Double avgRawWpm;
    private Double avgAccuracy;
    private Double bestAccuracy;
    private Double consistencyScore; // 0-100 based on standard deviation of WPM
    private Double improvementScore; // weighted progression score
    private Integer currentStreakDays; // active practice days streak
    private Integer longestStreakDays;
    private Long totalTests;
    private Double totalTimeSeconds;
    private Long totalCharacters;
    private Long totalErrors;
    private Integer latestWpm;
    private Double latestAccuracy;
    private Instant latestCompletedAt;
    private Long last7DaysTests;
    private Double last7DaysAvgWpm;
    private Double wpmChangeLast7Days;

    public PerformanceIntelligenceOverviewResponse() {
    }

    public PerformanceIntelligenceOverviewResponse(Integer bestWpm, Integer medianWpm, Double avgWpm,
                                                  Integer bestRawWpm, Double avgRawWpm,
                                                  Double avgAccuracy, Double bestAccuracy,
                                                  Double consistencyScore, Double improvementScore,
                                                  Integer currentStreakDays, Integer longestStreakDays,
                                                  Long totalTests, Double totalTimeSeconds,
                                                  Long totalCharacters, Long totalErrors,
                                                  Integer latestWpm, Double latestAccuracy,
                                                  Instant latestCompletedAt,
                                                  Long last7DaysTests, Double last7DaysAvgWpm,
                                                  Double wpmChangeLast7Days) {
        this.bestWpm = bestWpm;
        this.medianWpm = medianWpm;
        this.avgWpm = avgWpm;
        this.bestRawWpm = bestRawWpm;
        this.avgRawWpm = avgRawWpm;
        this.avgAccuracy = avgAccuracy;
        this.bestAccuracy = bestAccuracy;
        this.consistencyScore = consistencyScore;
        this.improvementScore = improvementScore;
        this.currentStreakDays = currentStreakDays;
        this.longestStreakDays = longestStreakDays;
        this.totalTests = totalTests;
        this.totalTimeSeconds = totalTimeSeconds;
        this.totalCharacters = totalCharacters;
        this.totalErrors = totalErrors;
        this.latestWpm = latestWpm;
        this.latestAccuracy = latestAccuracy;
        this.latestCompletedAt = latestCompletedAt;
        this.last7DaysTests = last7DaysTests;
        this.last7DaysAvgWpm = last7DaysAvgWpm;
        this.wpmChangeLast7Days = wpmChangeLast7Days;
    }

    public Integer getBestWpm() {
        return bestWpm;
    }

    public void setBestWpm(Integer bestWpm) {
        this.bestWpm = bestWpm;
    }

    public Integer getMedianWpm() {
        return medianWpm;
    }

    public void setMedianWpm(Integer medianWpm) {
        this.medianWpm = medianWpm;
    }

    public Double getAvgWpm() {
        return avgWpm;
    }

    public void setAvgWpm(Double avgWpm) {
        this.avgWpm = avgWpm;
    }

    public Integer getBestRawWpm() {
        return bestRawWpm;
    }

    public void setBestRawWpm(Integer bestRawWpm) {
        this.bestRawWpm = bestRawWpm;
    }

    public Double getAvgRawWpm() {
        return avgRawWpm;
    }

    public void setAvgRawWpm(Double avgRawWpm) {
        this.avgRawWpm = avgRawWpm;
    }

    public Double getAvgAccuracy() {
        return avgAccuracy;
    }

    public void setAvgAccuracy(Double avgAccuracy) {
        this.avgAccuracy = avgAccuracy;
    }

    public Double getBestAccuracy() {
        return bestAccuracy;
    }

    public void setBestAccuracy(Double bestAccuracy) {
        this.bestAccuracy = bestAccuracy;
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

    public Integer getCurrentStreakDays() {
        return currentStreakDays;
    }

    public void setCurrentStreakDays(Integer currentStreakDays) {
        this.currentStreakDays = currentStreakDays;
    }

    public Integer getLongestStreakDays() {
        return longestStreakDays;
    }

    public void setLongestStreakDays(Integer longestStreakDays) {
        this.longestStreakDays = longestStreakDays;
    }

    public Long getTotalTests() {
        return totalTests;
    }

    public void setTotalTests(Long totalTests) {
        this.totalTests = totalTests;
    }

    public Double getTotalTimeSeconds() {
        return totalTimeSeconds;
    }

    public void setTotalTimeSeconds(Double totalTimeSeconds) {
        this.totalTimeSeconds = totalTimeSeconds;
    }

    public Long getTotalCharacters() {
        return totalCharacters;
    }

    public void setTotalCharacters(Long totalCharacters) {
        this.totalCharacters = totalCharacters;
    }

    public Long getTotalErrors() {
        return totalErrors;
    }

    public void setTotalErrors(Long totalErrors) {
        this.totalErrors = totalErrors;
    }

    public Integer getLatestWpm() {
        return latestWpm;
    }

    public void setLatestWpm(Integer latestWpm) {
        this.latestWpm = latestWpm;
    }

    public Double getLatestAccuracy() {
        return latestAccuracy;
    }

    public void setLatestAccuracy(Double latestAccuracy) {
        this.latestAccuracy = latestAccuracy;
    }

    public Instant getLatestCompletedAt() {
        return latestCompletedAt;
    }

    public void setLatestCompletedAt(Instant latestCompletedAt) {
        this.latestCompletedAt = latestCompletedAt;
    }

    public Long getLast7DaysTests() {
        return last7DaysTests;
    }

    public void setLast7DaysTests(Long last7DaysTests) {
        this.last7DaysTests = last7DaysTests;
    }

    public Double getLast7DaysAvgWpm() {
        return last7DaysAvgWpm;
    }

    public void setLast7DaysAvgWpm(Double last7DaysAvgWpm) {
        this.last7DaysAvgWpm = last7DaysAvgWpm;
    }

    public Double getWpmChangeLast7Days() {
        return wpmChangeLast7Days;
    }

    public void setWpmChangeLast7Days(Double wpmChangeLast7Days) {
        this.wpmChangeLast7Days = wpmChangeLast7Days;
    }
}
