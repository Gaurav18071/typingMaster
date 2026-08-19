package com.flapboard.dto.response;

import java.util.List;

public class UserSkillProfileResponse {

    private List<UserSkillResponse> masteredSkills;
    private List<UserSkillResponse> nearMasterySkills;
    private List<UserSkillResponse> improvingSkills;
    private List<UserSkillResponse> needsPracticeSkills;
    private Integer totalSkillsTracked;
    private Double overallMasteryAverage;

    public UserSkillProfileResponse() {
    }

    public UserSkillProfileResponse(List<UserSkillResponse> masteredSkills,
                                    List<UserSkillResponse> nearMasterySkills,
                                    List<UserSkillResponse> improvingSkills,
                                    List<UserSkillResponse> needsPracticeSkills,
                                    Integer totalSkillsTracked,
                                    Double overallMasteryAverage) {
        this.masteredSkills = masteredSkills;
        this.nearMasterySkills = nearMasterySkills;
        this.improvingSkills = improvingSkills;
        this.needsPracticeSkills = needsPracticeSkills;
        this.totalSkillsTracked = totalSkillsTracked;
        this.overallMasteryAverage = overallMasteryAverage;
    }

    public List<UserSkillResponse> getMasteredSkills() {
        return masteredSkills;
    }

    public void setMasteredSkills(List<UserSkillResponse> masteredSkills) {
        this.masteredSkills = masteredSkills;
    }

    public List<UserSkillResponse> getNearMasterySkills() {
        return nearMasterySkills;
    }

    public void setNearMasterySkills(List<UserSkillResponse> nearMasterySkills) {
        this.nearMasterySkills = nearMasterySkills;
    }

    public List<UserSkillResponse> getImprovingSkills() {
        return improvingSkills;
    }

    public void setImprovingSkills(List<UserSkillResponse> improvingSkills) {
        this.improvingSkills = improvingSkills;
    }

    public List<UserSkillResponse> getNeedsPracticeSkills() {
        return needsPracticeSkills;
    }

    public void setNeedsPracticeSkills(List<UserSkillResponse> needsPracticeSkills) {
        this.needsPracticeSkills = needsPracticeSkills;
    }

    public Integer getTotalSkillsTracked() {
        return totalSkillsTracked;
    }

    public void setTotalSkillsTracked(Integer totalSkillsTracked) {
        this.totalSkillsTracked = totalSkillsTracked;
    }

    public Double getOverallMasteryAverage() {
        return overallMasteryAverage;
    }

    public void setOverallMasteryAverage(Double overallMasteryAverage) {
        this.overallMasteryAverage = overallMasteryAverage;
    }
}
