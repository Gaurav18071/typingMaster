package com.flapboard.dto.response;

import java.time.Instant;

public class PracticeHistoryItem {

    private Long id;
    private String target;
    private String category;
    private Double beforeAccuracy;
    private Double afterAccuracy;
    private Double accuracyDelta;
    private Integer wpm;
    private Instant completedAt;

    public PracticeHistoryItem() {
    }

    public PracticeHistoryItem(Long id, String target, String category, Double beforeAccuracy,
                               Double afterAccuracy, Double accuracyDelta, Integer wpm, Instant completedAt) {
        this.id = id;
        this.target = target;
        this.category = category;
        this.beforeAccuracy = beforeAccuracy;
        this.afterAccuracy = afterAccuracy;
        this.accuracyDelta = accuracyDelta;
        this.wpm = wpm;
        this.completedAt = completedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getBeforeAccuracy() {
        return beforeAccuracy;
    }

    public void setBeforeAccuracy(Double beforeAccuracy) {
        this.beforeAccuracy = beforeAccuracy;
    }

    public Double getAfterAccuracy() {
        return afterAccuracy;
    }

    public void setAfterAccuracy(Double afterAccuracy) {
        this.afterAccuracy = afterAccuracy;
    }

    public Double getAccuracyDelta() {
        return accuracyDelta;
    }

    public void setAccuracyDelta(Double accuracyDelta) {
        this.accuracyDelta = accuracyDelta;
    }

    public Integer getWpm() {
        return wpm;
    }

    public void setWpm(Integer wpm) {
        this.wpm = wpm;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
