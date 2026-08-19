package com.flapboard.dto.response;

import java.time.Instant;

public class PersonalRecordsResponse {

    private Integer fastestWpm;
    private Instant fastestDate;
    private String fastestMode;

    private Double bestAccuracy;
    private Instant bestAccuracyDate;
    private String bestAccuracyMode;

    private Integer highestCpm;
    private Instant highestCpmDate;

    private Double longestDurationSeconds;
    private Integer cleanestRunWpm;
    private Double cleanestRunAccuracy;
    private Integer cleanestRunBackspaces;

    public PersonalRecordsResponse() {
    }

    public Integer getFastestWpm() {
        return fastestWpm;
    }

    public void setFastestWpm(Integer fastestWpm) {
        this.fastestWpm = fastestWpm;
    }

    public Instant getFastestDate() {
        return fastestDate;
    }

    public void setFastestDate(Instant fastestDate) {
        this.fastestDate = fastestDate;
    }

    public String getFastestMode() {
        return fastestMode;
    }

    public void setFastestMode(String fastestMode) {
        this.fastestMode = fastestMode;
    }

    public Double getBestAccuracy() {
        return bestAccuracy;
    }

    public void setBestAccuracy(Double bestAccuracy) {
        this.bestAccuracy = bestAccuracy;
    }

    public Instant getBestAccuracyDate() {
        return bestAccuracyDate;
    }

    public void setBestAccuracyDate(Instant bestAccuracyDate) {
        this.bestAccuracyDate = bestAccuracyDate;
    }

    public String getBestAccuracyMode() {
        return bestAccuracyMode;
    }

    public void setBestAccuracyMode(String bestAccuracyMode) {
        this.bestAccuracyMode = bestAccuracyMode;
    }

    public Integer getHighestCpm() {
        return highestCpm;
    }

    public void setHighestCpm(Integer highestCpm) {
        this.highestCpm = highestCpm;
    }

    public Instant getHighestCpmDate() {
        return highestCpmDate;
    }

    public void setHighestCpmDate(Instant highestCpmDate) {
        this.highestCpmDate = highestCpmDate;
    }

    public Double getLongestDurationSeconds() {
        return longestDurationSeconds;
    }

    public void setLongestDurationSeconds(Double longestDurationSeconds) {
        this.longestDurationSeconds = longestDurationSeconds;
    }

    public Integer getCleanestRunWpm() {
        return cleanestRunWpm;
    }

    public void setCleanestRunWpm(Integer cleanestRunWpm) {
        this.cleanestRunWpm = cleanestRunWpm;
    }

    public Double getCleanestRunAccuracy() {
        return cleanestRunAccuracy;
    }

    public void setCleanestRunAccuracy(Double cleanestRunAccuracy) {
        this.cleanestRunAccuracy = cleanestRunAccuracy;
    }

    public Integer getCleanestRunBackspaces() {
        return cleanestRunBackspaces;
    }

    public void setCleanestRunBackspaces(Integer cleanestRunBackspaces) {
        this.cleanestRunBackspaces = cleanestRunBackspaces;
    }
}
