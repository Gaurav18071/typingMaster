package com.flapboard.controller;

import com.flapboard.dto.response.*;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.ProgressAnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressAnalyticsService progressAnalyticsService;

    public ProgressController(ProgressAnalyticsService progressAnalyticsService) {
        this.progressAnalyticsService = progressAnalyticsService;
    }

    @GetMapping("/overview")
    public ResponseEntity<DashboardOverviewResponse> getOverview(@AuthenticationPrincipal UserPrincipal principal) {
        DashboardOverviewResponse response = progressAnalyticsService.getOverview(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/trends")
    public ResponseEntity<ProgressTrendsResponse> getTrends(@AuthenticationPrincipal UserPrincipal principal) {
        ProgressTrendsResponse response = progressAnalyticsService.getTrends(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/records")
    public ResponseEntity<PersonalRecordsResponse> getRecords(@AuthenticationPrincipal UserPrincipal principal) {
        PersonalRecordsResponse response = progressAnalyticsService.getPersonalRecords(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/weaknesses")
    public ResponseEntity<WeaknessProgressResponse> getWeaknesses(@AuthenticationPrincipal UserPrincipal principal) {
        WeaknessProgressResponse response = progressAnalyticsService.getWeaknessProgress(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/practice-history")
    public ResponseEntity<List<PracticeHistoryItem>> getPracticeHistory(@AuthenticationPrincipal UserPrincipal principal) {
        List<PracticeHistoryItem> response = progressAnalyticsService.getPracticeHistory(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/recommendation")
    public ResponseEntity<NextActionRecommendation> getRecommendation(@AuthenticationPrincipal UserPrincipal principal) {
        NextActionRecommendation response = progressAnalyticsService.getNextRecommendation(principal);
        return ResponseEntity.ok(response);
    }
}
