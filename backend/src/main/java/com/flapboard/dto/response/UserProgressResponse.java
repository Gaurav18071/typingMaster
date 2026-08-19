package com.flapboard.dto.response;

public class UserProgressResponse {

    private UserResponse user;
    private Integer bestWpm;
    private Double avgWpm;
    private Double avgAccuracy;
    private Long totalTests;
    private Double totalTimeSeconds;
    private TypingSessionResponse latestSession;

    public UserProgressResponse() {
    }

    public UserProgressResponse(UserResponse user, Integer bestWpm, Double avgWpm, Double avgAccuracy,
                                Long totalTests, Double totalTimeSeconds, TypingSessionResponse latestSession) {
        this.user = user;
        this.bestWpm = bestWpm;
        this.avgWpm = avgWpm;
        this.avgAccuracy = avgAccuracy;
        this.totalTests = totalTests;
        this.totalTimeSeconds = totalTimeSeconds;
        this.latestSession = latestSession;
    }

    public UserResponse getUser() {
        return user;
    }

    public void setUser(UserResponse user) {
        this.user = user;
    }

    public Integer getBestWpm() {
        return bestWpm;
    }

    public void setBestWpm(Integer bestWpm) {
        this.bestWpm = bestWpm;
    }

    public Double getAvgWpm() {
        return avgWpm;
    }

    public void setAvgWpm(Double avgWpm) {
        this.avgWpm = avgWpm;
    }

    public Double getAvgAccuracy() {
        return avgAccuracy;
    }

    public void setAvgAccuracy(Double avgAccuracy) {
        this.avgAccuracy = avgAccuracy;
    }

    public Long getTotalTests() {
        return totalTests;
    }

    public void setTotalTests(Long totalTests) {
        this.totalTests = totalTests;
    }

    public Double getTotalTimeSeconds() {
        return totalTimeSeconds;
    }

    public void setTotalTimeSeconds(Double totalTimeSeconds) {
        this.totalTimeSeconds = totalTimeSeconds;
    }

    public TypingSessionResponse getLatestSession() {
        return latestSession;
    }

    public void setLatestSession(TypingSessionResponse latestSession) {
        this.latestSession = latestSession;
    }
}
