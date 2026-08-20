package com.flapboard.ai.service;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class AiRateLimiter {

    private static final long MIN_INTERVAL_MILLIS = 2000; // 2 seconds minimum between calls
    private static final int MAX_REQUESTS_PER_HOUR = 60;

    private final Map<Long, UserRateInfo> userRequests = new ConcurrentHashMap<>();

    public synchronized boolean allowRequest(Long userId) {
        long now = System.currentTimeMillis();
        UserRateInfo info = userRequests.computeIfAbsent(userId, k -> new UserRateInfo());

        // Check cooldown
        if (now - info.lastRequestTimestamp < MIN_INTERVAL_MILLIS) {
            return false;
        }

        // Reset hour window if expired (3600 seconds = 3,600,000 ms)
        if (now - info.windowStartTimestamp > 3600000) {
            info.windowStartTimestamp = now;
            info.requestCount = 0;
        }

        // Check hourly quota
        if (info.requestCount >= MAX_REQUESTS_PER_HOUR) {
            return false;
        }

        // Record request
        info.lastRequestTimestamp = now;
        info.requestCount++;
        return true;
    }

    private static class UserRateInfo {
        long lastRequestTimestamp = 0;
        long windowStartTimestamp = System.currentTimeMillis();
        int requestCount = 0;
    }
}
