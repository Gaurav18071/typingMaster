package com.flapboard.ai.dto;

public class WeaknessItemDto {

    private String area;
    private String evidence;
    private String severity; // "LOW", "MEDIUM", "HIGH"

    public WeaknessItemDto() {
    }

    public WeaknessItemDto(String area, String evidence, String severity) {
        this.area = area;
        this.evidence = evidence;
        this.severity = severity;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public String getEvidence() {
        return evidence;
    }

    public void setEvidence(String evidence) {
        this.evidence = evidence;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }
}
