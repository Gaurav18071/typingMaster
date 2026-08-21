package com.flapboard.controller;

import com.flapboard.dto.response.*;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.ProgressAnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics & Intelligence", description = "Endpoints for advanced typing intelligence, consistency metrics, and adaptive drill evaluation")
public class AnalyticsController {

    private final ProgressAnalyticsService progressAnalyticsService;

    public AnalyticsController(ProgressAnalyticsService progressAnalyticsService) {
        this.progressAnalyticsService = progressAnalyticsService;
    }

    @GetMapping("/overview")
    @Operation(summary = "Get advanced performance intelligence overview",
            description = "Calculates average WPM, median WPM, raw WPM, consistency score (standard deviation coefficient), improvement score, streaks, and totals.")
    public ResponseEntity<PerformanceIntelligenceOverviewResponse> getOverview(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getPerformanceIntelligenceOverview(principal));
    }

    @GetMapping("/trends")
    @Operation(summary = "Get historical trends with moving averages",
            description = "Returns sequential performance points with 7-session rolling averages and linear regression slope.")
    public ResponseEntity<ProgressTrendsResponse> getTrends(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getTrends(principal));
    }

    @GetMapping("/comparison")
    @Operation(summary = "Get session comparison",
            description = "Compares the latest session against the previous session with velocity and error percentage deltas.")
    public ResponseEntity<SessionComparisonResponse> getComparison(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getSessionComparison(principal));
    }

    @GetMapping("/adaptive-effectiveness")
    @Operation(summary = "Get adaptive training effectiveness",
            description = "Quantifies error reduction percentages and accuracy deltas achieved through adaptive drills.")
    public ResponseEntity<AdaptiveEffectivenessResponse> getAdaptiveEffectiveness(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getAdaptiveEffectiveness(principal));
    }

    @GetMapping("/character-insights")
    @Operation(summary = "Get character and bigram error insights",
            description = "Returns top error characters, bigram difficulty ratings, and normalized heatmap weights.")
    public ResponseEntity<CharacterInsightsResponse> getCharacterInsights(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getCharacterInsights(principal));
    }

    @GetMapping("/records")
    @Operation(summary = "Get personal records",
            description = "Returns all-time user personal bests across speed, accuracy, and clean runs.")
    public ResponseEntity<PersonalRecordsResponse> getRecords(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getPersonalRecords(principal));
    }

    @GetMapping("/weaknesses")
    @Operation(summary = "Get weakness trend status",
            description = "Returns active, improving, and persistent weakness targets.")
    public ResponseEntity<WeaknessProgressResponse> getWeaknesses(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressAnalyticsService.getWeaknessProgress(principal));
    }
}
