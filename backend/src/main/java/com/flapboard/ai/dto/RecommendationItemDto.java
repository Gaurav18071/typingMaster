package com.flapboard.ai.dto;

public class RecommendationItemDto {

    private String type; // "ACCURACY", "SPEED", "RHYTHM", "KEY_PATTERN", "WORD_PATTERN"
    private String instruction;
    private String target;

    public RecommendationItemDto() {
    }

    public RecommendationItemDto(String type, String instruction, String target) {
        this.type = type;
        this.instruction = instruction;
        this.target = target;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getInstruction() {
        return instruction;
    }

    public void setInstruction(String instruction) {
        this.instruction = instruction;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }
}
