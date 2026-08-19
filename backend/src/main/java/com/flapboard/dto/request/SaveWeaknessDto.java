package com.flapboard.dto.request;

public class SaveWeaknessDto {

    private String target;
    private String category;
    private Double errorRate;
    private String status;

    public SaveWeaknessDto() {
    }

    public SaveWeaknessDto(String target, String category, Double errorRate, String status) {
        this.target = target;
        this.category = category;
        this.errorRate = errorRate;
        this.status = status;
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

    public Double getErrorRate() {
        return errorRate;
    }

    public void setErrorRate(Double errorRate) {
        this.errorRate = errorRate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
