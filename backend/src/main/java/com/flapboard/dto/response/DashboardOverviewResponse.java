package com.flapboard.dto.response;

public class DashboardOverviewResponse {

    private Integer bestWpm;
    private Double avgWpm;
    private Double avgAccuracy;
    private Long totalTests;
    private Double totalTimeSeconds;
    private Integer latestWpm;
    private Double latestAccuracy;
    private Long last7DaysTests;
    private Double last7DaysAvgWpm;
    private Double wpmChangeLast7Days;

    public DashboardOverviewResponse() {
    }

    public DashboardOverviewResponse(Integer bestWpm, Double avgWpm, Double avgAccuracy, Long totalTests,
                                     Double totalTimeSeconds, Integer latestWpm, Double latestAccuracy,
                                     Long last7DaysTests, Double last7DaysAvgWpm, Double wpmChangeLast7Days) {
        this.bestWpm = bestWpm;
        this.avgWpm = avgWpm;
        this.avgAccuracy = avgAccuracy;
        this.totalTests = totalTests;
        this.totalTimeSeconds = totalTimeSeconds;
        this.latestWpm = latestWpm;
        this.latestAccuracy = latestAccuracy;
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

    public Double getAvgWpm() {
        return avgWpm;
    }

    public void setAvgWpm(Double avgWpm) {
        this.avgWpm = avgWpm;
    }

    public Double getAvgAccuracy() {
        return avgAccuracy;
    }

    public void setAvgAccuracy(Double avgAccuracy) {
        this.avgAccuracy = avgAccuracy;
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
