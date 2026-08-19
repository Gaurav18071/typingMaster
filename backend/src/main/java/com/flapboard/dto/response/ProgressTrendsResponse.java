package com.flapboard.dto.response;

import java.util.List;

public class ProgressTrendsResponse {

    private List<TrendHistoryPoint> historyPoints;
    private String trendStatus; // IMPROVING, STABLE, DECLINING, INSUFFICIENT_DATA
    private Double wpmSlope;
    private Double accuracySlope;
    private String trendMessage;
    private String speedAccuracyInsight;
    private Double movingAvgWpm;

    public ProgressTrendsResponse() {
    }

    public ProgressTrendsResponse(List<TrendHistoryPoint> historyPoints, String trendStatus,
                                  Double wpmSlope, Double accuracySlope, String trendMessage,
                                  String speedAccuracyInsight, Double movingAvgWpm) {
        this.historyPoints = historyPoints;
        this.trendStatus = trendStatus;
        this.wpmSlope = wpmSlope;
        this.accuracySlope = accuracySlope;
        this.trendMessage = trendMessage;
        this.speedAccuracyInsight = speedAccuracyInsight;
        this.movingAvgWpm = movingAvgWpm;
    }

    public List<TrendHistoryPoint> getHistoryPoints() {
        return historyPoints;
    }

    public void setHistoryPoints(List<TrendHistoryPoint> historyPoints) {
        this.historyPoints = historyPoints;
    }

    public String getTrendStatus() {
        return trendStatus;
    }

    public void setTrendStatus(String trendStatus) {
        this.trendStatus = trendStatus;
    }

    public Double getWpmSlope() {
        return wpmSlope;
    }

    public void setWpmSlope(Double wpmSlope) {
        this.wpmSlope = wpmSlope;
    }

    public Double getAccuracySlope() {
        return accuracySlope;
    }

    public void setAccuracySlope(Double accuracySlope) {
        this.accuracySlope = accuracySlope;
    }

    public String getTrendMessage() {
        return trendMessage;
    }

    public void setTrendMessage(String trendMessage) {
        this.trendMessage = trendMessage;
    }

    public String getSpeedAccuracyInsight() {
        return speedAccuracyInsight;
    }

    public void setSpeedAccuracyInsight(String speedAccuracyInsight) {
        this.speedAccuracyInsight = speedAccuracyInsight;
    }

    public Double getMovingAvgWpm() {
        return movingAvgWpm;
    }

    public void setMovingAvgWpm(Double movingAvgWpm) {
        this.movingAvgWpm = movingAvgWpm;
    }
}
