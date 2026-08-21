package com.flapboard.dto.response;

import java.util.List;

public class AdaptiveEffectivenessResponse {

    private long totalAdaptiveDrills;
    private double averageAccuracyGain;
    private double averageErrorReductionPercent;
    private List<TargetImprovementItem> topImprovedTargets;
    private String overallVerdict;

    public AdaptiveEffectivenessResponse() {
    }

    public AdaptiveEffectivenessResponse(long totalAdaptiveDrills, double averageAccuracyGain,
                                         double averageErrorReductionPercent,
                                         List<TargetImprovementItem> topImprovedTargets,
                                         String overallVerdict) {
        this.totalAdaptiveDrills = totalAdaptiveDrills;
        this.averageAccuracyGain = averageAccuracyGain;
        this.averageErrorReductionPercent = averageErrorReductionPercent;
        this.topImprovedTargets = topImprovedTargets;
        this.overallVerdict = overallVerdict;
    }

    public static class TargetImprovementItem {
        private String target;
        private String category;
        private double baselineErrorRate;
        private double postPracticeErrorRate;
        private double errorReductionPercent;
        private double accuracyGain;
        private int practiceCount;

        public TargetImprovementItem() {
        }

        public TargetImprovementItem(String target, String category, double baselineErrorRate,
                                     double postPracticeErrorRate, double errorReductionPercent,
                                     double accuracyGain, int practiceCount) {
            this.target = target;
            this.category = category;
            this.baselineErrorRate = baselineErrorRate;
            this.postPracticeErrorRate = postPracticeErrorRate;
            this.errorReductionPercent = errorReductionPercent;
            this.accuracyGain = accuracyGain;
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

        public double getBaselineErrorRate() {
            return baselineErrorRate;
        }

        public void setBaselineErrorRate(double baselineErrorRate) {
            this.baselineErrorRate = baselineErrorRate;
        }

        public double getPostPracticeErrorRate() {
            return postPracticeErrorRate;
        }

        public void setPostPracticeErrorRate(double postPracticeErrorRate) {
            this.postPracticeErrorRate = postPracticeErrorRate;
        }

        public double getErrorReductionPercent() {
            return errorReductionPercent;
        }

        public void setErrorReductionPercent(double errorReductionPercent) {
            this.errorReductionPercent = errorReductionPercent;
        }

        public double getAccuracyGain() {
            return accuracyGain;
        }

        public void setAccuracyGain(double accuracyGain) {
            this.accuracyGain = accuracyGain;
        }

        public int getPracticeCount() {
            return practiceCount;
        }

        public void setPracticeCount(int practiceCount) {
            this.practiceCount = practiceCount;
        }
    }

    public long getTotalAdaptiveDrills() {
        return totalAdaptiveDrills;
    }

    public void setTotalAdaptiveDrills(long totalAdaptiveDrills) {
        this.totalAdaptiveDrills = totalAdaptiveDrills;
    }

    public double getAverageAccuracyGain() {
        return averageAccuracyGain;
    }

    public void setAverageAccuracyGain(double averageAccuracyGain) {
        this.averageAccuracyGain = averageAccuracyGain;
    }

    public double getAverageErrorReductionPercent() {
        return averageErrorReductionPercent;
    }

    public void setAverageErrorReductionPercent(double averageErrorReductionPercent) {
        this.averageErrorReductionPercent = averageErrorReductionPercent;
    }

    public List<TargetImprovementItem> getTopImprovedTargets() {
        return topImprovedTargets;
    }

    public void setTopImprovedTargets(List<TargetImprovementItem> topImprovedTargets) {
        this.topImprovedTargets = topImprovedTargets;
    }

    public String getOverallVerdict() {
        return overallVerdict;
    }

    public void setOverallVerdict(String overallVerdict) {
        this.overallVerdict = overallVerdict;
    }
}
