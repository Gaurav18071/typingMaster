package com.flapboard.controller;

import com.flapboard.dto.response.*;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.ProgressAnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@Tag(name = "Progress & Analytics", description = "Endpoints for user performance trends, historical records, and weakness tracking")
public class ProgressController {

    private final ProgressAnalyticsService progressAnalyticsService;

    public ProgressController(ProgressAnalyticsService progressAnalyticsService) {
        this.progressAnalyticsService = progressAnalyticsService;
    }

    @GetMapping("/overview")
    @Operation(summary = "Get progress overview", description = "Aggregates key user typing benchmarks, total practice time, average speed, and accuracy.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Overview retrieved",
                    content = @Content(schema = @Schema(implementation = DashboardOverviewResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<DashboardOverviewResponse> getOverview(@AuthenticationPrincipal UserPrincipal principal) {
        DashboardOverviewResponse response = progressAnalyticsService.getOverview(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/trends")
    @Operation(summary = "Get historical trends", description = "Returns sequential performance data points for WPM, accuracy, and error counts.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Trends retrieved",
                    content = @Content(schema = @Schema(implementation = ProgressTrendsResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<ProgressTrendsResponse> getTrends(@AuthenticationPrincipal UserPrincipal principal) {
        ProgressTrendsResponse response = progressAnalyticsService.getTrends(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/records")
    @Operation(summary = "Get personal records", description = "Retrieves user personal bests across 15s, 30s, 60s, and 120s modes.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Personal records retrieved",
                    content = @Content(schema = @Schema(implementation = PersonalRecordsResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<PersonalRecordsResponse> getRecords(@AuthenticationPrincipal UserPrincipal principal) {
        PersonalRecordsResponse response = progressAnalyticsService.getPersonalRecords(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/weaknesses")
    @Operation(summary = "Get weakness progress", description = "Returns active weakness clusters, error frequencies, and remediation status.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Weakness progress retrieved",
                    content = @Content(schema = @Schema(implementation = WeaknessProgressResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<WeaknessProgressResponse> getWeaknesses(@AuthenticationPrincipal UserPrincipal principal) {
        WeaknessProgressResponse response = progressAnalyticsService.getWeaknessProgress(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/practice-history")
    @Operation(summary = "Get practice history", description = "Returns recent targeted practice sessions and mastery delta.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Practice history retrieved",
                    content = @Content(array = @ArraySchema(schema = @Schema(implementation = PracticeHistoryItem.class)))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<List<PracticeHistoryItem>> getPracticeHistory(@AuthenticationPrincipal UserPrincipal principal) {
        List<PracticeHistoryItem> response = progressAnalyticsService.getPracticeHistory(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/recommendation")
    @Operation(summary = "Get next recommended action", description = "Calculates the highest-priority practice focus for the user.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Recommendation calculated",
                    content = @Content(schema = @Schema(implementation = NextActionRecommendation.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<NextActionRecommendation> getRecommendation(@AuthenticationPrincipal UserPrincipal principal) {
        NextActionRecommendation response = progressAnalyticsService.getNextRecommendation(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/performance-intelligence")
    @Operation(summary = "Get performance intelligence profile", description = "Calculates median WPM, consistency score, improvement score, and streaks.")
    public ResponseEntity<PerformanceIntelligenceOverviewResponse> getPerformanceIntelligence(@AuthenticationPrincipal UserPrincipal principal) {
        PerformanceIntelligenceOverviewResponse response = progressAnalyticsService.getPerformanceIntelligenceOverview(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/comparison")
    @Operation(summary = "Get session-over-session comparison", description = "Compares the two most recent typing sessions with delta metrics.")
    public ResponseEntity<SessionComparisonResponse> getSessionComparison(@AuthenticationPrincipal UserPrincipal principal) {
        SessionComparisonResponse response = progressAnalyticsService.getSessionComparison(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/adaptive-effectiveness")
    @Operation(summary = "Get adaptive drill effectiveness", description = "Measures before vs after error rates and accuracy gains across practice drills.")
    public ResponseEntity<AdaptiveEffectivenessResponse> getAdaptiveEffectiveness(@AuthenticationPrincipal UserPrincipal principal) {
        AdaptiveEffectivenessResponse response = progressAnalyticsService.getAdaptiveEffectiveness(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/character-insights")
    @Operation(summary = "Get character and bigram insights", description = "Returns most problematic keys, error rates, and bigram patterns.")
    public ResponseEntity<CharacterInsightsResponse> getCharacterInsights(@AuthenticationPrincipal UserPrincipal principal) {
        CharacterInsightsResponse response = progressAnalyticsService.getCharacterInsights(principal);
        return ResponseEntity.ok(response);
    }
}
