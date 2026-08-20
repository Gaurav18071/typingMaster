package com.flapboard.controller;

import com.flapboard.dto.request.SubmitPracticeEvaluationRequest;
import com.flapboard.dto.response.*;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.AdaptiveEngineService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/adaptive")
@Tag(name = "Adaptive Engine", description = "Endpoints for deterministic skill estimation, dynamic practice generation, and adaptive difficulty scaling")
public class AdaptiveController {

    private final AdaptiveEngineService adaptiveEngineService;

    public AdaptiveController(AdaptiveEngineService adaptiveEngineService) {
        this.adaptiveEngineService = adaptiveEngineService;
    }

    @GetMapping("/current-focus")
    @Operation(summary = "Get current adaptive focus", description = "Retrieves user skill profile and prioritizes the next muscle memory focus area.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Focus area retrieved",
                    content = @Content(schema = @Schema(implementation = CurrentFocusResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<CurrentFocusResponse> getCurrentFocus(@AuthenticationPrincipal UserPrincipal principal) {
        CurrentFocusResponse response = adaptiveEngineService.getCurrentFocus(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/next-plan")
    @Operation(summary = "Generate next practice plan", description = "Generates calibrated practice drill content matched to user skill level and weak keys.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Practice plan generated",
                    content = @Content(schema = @Schema(implementation = PracticePlanResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<PracticePlanResponse> getNextPlan(@AuthenticationPrincipal UserPrincipal principal) {
        PracticePlanResponse response = adaptiveEngineService.generateNextPlan(principal);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/evaluate")
    @Operation(summary = "Evaluate practice drill", description = "Evaluates drill performance, updates skill mastery ratings, and adapts difficulty scaling.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Practice evaluated successfully",
                    content = @Content(schema = @Schema(implementation = PracticeEvaluationResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid evaluation parameters",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<PracticeEvaluationResponse> evaluatePractice(
            @Valid @RequestBody SubmitPracticeEvaluationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        PracticeEvaluationResponse response = adaptiveEngineService.evaluatePractice(request, principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/skills")
    @Operation(summary = "Get user skill profile", description = "Returns detailed mastery score, attempt count, and difficulty level across all skill domains.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Skill profile retrieved",
                    content = @Content(schema = @Schema(implementation = UserSkillProfileResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<UserSkillProfileResponse> getSkills(@AuthenticationPrincipal UserPrincipal principal) {
        UserSkillProfileResponse response = adaptiveEngineService.getUserSkillProfile(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history")
    @Operation(summary = "Get adaptive session history", description = "Returns a chronological history of adaptive training sessions.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Adaptive history retrieved",
                    content = @Content(array = @ArraySchema(schema = @Schema(implementation = AdaptiveSessionSummaryResponse.class)))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<List<AdaptiveSessionSummaryResponse>> getHistory(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<AdaptiveSessionSummaryResponse> response = adaptiveEngineService.getAdaptiveHistory(principal);
        return ResponseEntity.ok(response);
    }
}
