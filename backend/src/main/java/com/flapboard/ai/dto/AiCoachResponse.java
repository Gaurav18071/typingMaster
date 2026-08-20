package com.flapboard.ai.dto;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

public class AiCoachResponse {

    private String summary;
    private List<String> strengths = new ArrayList<>();
    private List<WeaknessItemDto> weaknesses = new ArrayList<>();
    private List<RecommendationItemDto> recommendations = new ArrayList<>();
    private String recommendedDifficulty = "MEDIUM"; // "EASY", "MEDIUM", "HARD"
    private List<String> practiceFocus = new ArrayList<>();
    private String nextSessionGoal;
    private String provider = "DETERMINISTIC_FALLBACK"; // "LLM" or "DETERMINISTIC_FALLBACK"
    private Instant analyzedAt = Instant.now();

    public AiCoachResponse() {
    }

    public AiCoachResponse(String summary,
                           List<String> strengths,
                           List<WeaknessItemDto> weaknesses,
                           List<RecommendationItemDto> recommendations,
                           String recommendedDifficulty,
                           List<String> practiceFocus,
                           String nextSessionGoal,
                           String provider) {
        this.summary = summary;
        this.strengths = strengths != null ? strengths : new ArrayList<>();
        this.weaknesses = weaknesses != null ? weaknesses : new ArrayList<>();
        this.recommendations = recommendations != null ? recommendations : new ArrayList<>();
        this.recommendedDifficulty = recommendedDifficulty != null ? recommendedDifficulty : "MEDIUM";
        this.practiceFocus = practiceFocus != null ? practiceFocus : new ArrayList<>();
        this.nextSessionGoal = nextSessionGoal;
        this.provider = provider != null ? provider : "DETERMINISTIC_FALLBACK";
        this.analyzedAt = Instant.now();
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public List<String> getStrengths() {
        return strengths;
    }

    public void setStrengths(List<String> strengths) {
        this.strengths = strengths;
    }

    public List<WeaknessItemDto> getWeaknesses() {
        return weaknesses;
    }

    public void setWeaknesses(List<WeaknessItemDto> weaknesses) {
        this.weaknesses = weaknesses;
    }

    public List<RecommendationItemDto> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<RecommendationItemDto> recommendations) {
        this.recommendations = recommendations;
    }

    public String getRecommendedDifficulty() {
        return recommendedDifficulty;
    }

    public void setRecommendedDifficulty(String recommendedDifficulty) {
        this.recommendedDifficulty = recommendedDifficulty;
    }

    public List<String> getPracticeFocus() {
        return practiceFocus;
    }

    public void setPracticeFocus(List<String> practiceFocus) {
        this.practiceFocus = practiceFocus;
    }

    public String getNextSessionGoal() {
        return nextSessionGoal;
    }

    public void setNextSessionGoal(String nextSessionGoal) {
        this.nextSessionGoal = nextSessionGoal;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public Instant getAnalyzedAt() {
        return analyzedAt;
    }

    public void setAnalyzedAt(Instant analyzedAt) {
        this.analyzedAt = analyzedAt;
    }
}
