package com.flapboard.dto.response;

public class WeaknessProgressItem {

    private String target;
    private String category;
    private Double currentErrorRate;
    private Double previousErrorRate;
    private Double errorRateDelta; // negative delta = improvement (e.g. -0.07 = 7% less errors)
    private String status; // NEEDS_PRACTICE, IMPROVING, PERSISTENT, RESOLVED
    private Long practiceCount;

    public WeaknessProgressItem() {
    }

    public WeaknessProgressItem(String target, String category, Double currentErrorRate,
                                Double previousErrorRate, Double errorRateDelta, String status, Long practiceCount) {
        this.target = target;
        this.category = category;
        this.currentErrorRate = currentErrorRate;
        this.previousErrorRate = previousErrorRate;
        this.errorRateDelta = errorRateDelta;
        this.status = status;
        this.practiceCount = practiceCount;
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

    public Double getCurrentErrorRate() {
        return currentErrorRate;
    }

    public void setCurrentErrorRate(Double currentErrorRate) {
        this.currentErrorRate = currentErrorRate;
    }

    public Double getPreviousErrorRate() {
        return previousErrorRate;
    }

    public void setPreviousErrorRate(Double previousErrorRate) {
        this.previousErrorRate = previousErrorRate;
    }

    public Double getErrorRateDelta() {
        return errorRateDelta;
    }

    public void setErrorRateDelta(Double errorRateDelta) {
        this.errorRateDelta = errorRateDelta;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Long getPracticeCount() {
        return practiceCount;
    }

    public void setPracticeCount(Long practiceCount) {
        this.practiceCount = practiceCount;
    }
}
