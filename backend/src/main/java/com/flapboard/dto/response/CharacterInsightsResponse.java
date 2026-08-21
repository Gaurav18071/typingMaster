package com.flapboard.dto.response;

import java.util.List;
import java.util.Map;

public class CharacterInsightsResponse {

    private List<CharacterStatItem> topMistakeKeys;
    private List<CharacterStatItem> topAccurateKeys;
    private List<BigramStatItem> topErrorBigrams;
    private Map<String, Double> characterHeatmap; // Character -> error intensity 0.0 to 1.0

    public CharacterInsightsResponse() {
    }

    public CharacterInsightsResponse(List<CharacterStatItem> topMistakeKeys,
                                    List<CharacterStatItem> topAccurateKeys,
                                    List<BigramStatItem> topErrorBigrams,
                                    Map<String, Double> characterHeatmap) {
        this.topMistakeKeys = topMistakeKeys;
        this.topAccurateKeys = topAccurateKeys;
        this.topErrorBigrams = topErrorBigrams;
        this.characterHeatmap = characterHeatmap;
    }

    public static class CharacterStatItem {
        private String character;
        private double errorRate;
        private long errorCount;
        private String status;

        public CharacterStatItem() {
        }

        public CharacterStatItem(String character, double errorRate, long errorCount, String status) {
            this.character = character;
            this.errorRate = errorRate;
            this.errorCount = errorCount;
            this.status = status;
        }

        public String getCharacter() {
            return character;
        }

        public void setCharacter(String character) {
            this.character = character;
        }

        public double getErrorRate() {
            return errorRate;
        }

        public void setErrorRate(double errorRate) {
            this.errorRate = errorRate;
        }

        public long getErrorCount() {
            return errorCount;
        }

        public void setErrorCount(long errorCount) {
            this.errorCount = errorCount;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }

    public static class BigramStatItem {
        private String bigram;
        private double errorRate;
        private long occurrences;
        private String suggestion;

        public BigramStatItem() {
        }

        public BigramStatItem(String bigram, double errorRate, long occurrences, String suggestion) {
            this.bigram = bigram;
            this.errorRate = errorRate;
            this.occurrences = occurrences;
            this.suggestion = suggestion;
        }

        public String getBigram() {
            return bigram;
        }

        public void setBigram(String bigram) {
            this.bigram = bigram;
        }

        public double getErrorRate() {
            return errorRate;
        }

        public void setErrorRate(double errorRate) {
            this.errorRate = errorRate;
        }

        public long getOccurrences() {
            return occurrences;
        }

        public void setOccurrences(long occurrences) {
            this.occurrences = occurrences;
        }

        public String getSuggestion() {
            return suggestion;
        }

        public void setSuggestion(String suggestion) {
            this.suggestion = suggestion;
        }
    }

    public List<CharacterStatItem> getTopMistakeKeys() {
        return topMistakeKeys;
    }

    public void setTopMistakeKeys(List<CharacterStatItem> topMistakeKeys) {
        this.topMistakeKeys = topMistakeKeys;
    }

    public List<CharacterStatItem> getTopAccurateKeys() {
        return topAccurateKeys;
    }

    public void setTopAccurateKeys(List<CharacterStatItem> topAccurateKeys) {
        this.topAccurateKeys = topAccurateKeys;
    }

    public List<BigramStatItem> getTopErrorBigrams() {
        return topErrorBigrams;
    }

    public void setTopErrorBigrams(List<BigramStatItem> topErrorBigrams) {
        this.topErrorBigrams = topErrorBigrams;
    }

    public Map<String, Double> getCharacterHeatmap() {
        return characterHeatmap;
    }

    public void setCharacterHeatmap(Map<String, Double> characterHeatmap) {
        this.characterHeatmap = characterHeatmap;
    }
}
