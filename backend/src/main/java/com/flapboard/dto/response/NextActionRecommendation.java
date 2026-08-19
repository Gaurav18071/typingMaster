package com.flapboard.dto.response;

public class NextActionRecommendation {

    private String actionType; // PRACTICE_TARGET, TAKE_TEST, PUSH_SPEED, FOCUS_ACCURACY
    private String title;
    private String description;
    private String target;
    private String category;
    private String buttonText;
    private String drillType;

    public NextActionRecommendation() {
    }

    public NextActionRecommendation(String actionType, String title, String description,
                                    String target, String category, String buttonText, String drillType) {
        this.actionType = actionType;
        this.title = title;
        this.description = description;
        this.target = target;
        this.category = category;
        this.buttonText = buttonText;
        this.drillType = drillType;
    }

    public String getActionType() {
        return actionType;
    }

    public void setActionType(String actionType) {
        this.actionType = actionType;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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

    public String getButtonText() {
        return buttonText;
    }

    public void setButtonText(String buttonText) {
        this.buttonText = buttonText;
    }

    public String getDrillType() {
        return drillType;
    }

    public void setDrillType(String drillType) {
        this.drillType = drillType;
    }
}
