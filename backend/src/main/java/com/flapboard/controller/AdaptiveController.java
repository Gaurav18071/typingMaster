package com.flapboard.controller;

import com.flapboard.dto.request.SubmitPracticeEvaluationRequest;
import com.flapboard.dto.response.*;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.AdaptiveEngineService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/adaptive")
public class AdaptiveController {

    private final AdaptiveEngineService adaptiveEngineService;

    public AdaptiveController(AdaptiveEngineService adaptiveEngineService) {
        this.adaptiveEngineService = adaptiveEngineService;
    }

    @GetMapping("/current-focus")
    public ResponseEntity<CurrentFocusResponse> getCurrentFocus(@AuthenticationPrincipal UserPrincipal principal) {
        CurrentFocusResponse response = adaptiveEngineService.getCurrentFocus(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/next-plan")
    public ResponseEntity<PracticePlanResponse> getNextPlan(@AuthenticationPrincipal UserPrincipal principal) {
        PracticePlanResponse response = adaptiveEngineService.generateNextPlan(principal);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/evaluate")
    public ResponseEntity<PracticeEvaluationResponse> evaluatePractice(
            @Valid @RequestBody SubmitPracticeEvaluationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        PracticeEvaluationResponse response = adaptiveEngineService.evaluatePractice(request, principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/skills")
    public ResponseEntity<UserSkillProfileResponse> getSkills(@AuthenticationPrincipal UserPrincipal principal) {
        UserSkillProfileResponse response = adaptiveEngineService.getUserSkillProfile(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history")
    public ResponseEntity<List<AdaptiveSessionSummaryResponse>> getHistory(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<AdaptiveSessionSummaryResponse> response = adaptiveEngineService.getAdaptiveHistory(principal);
        return ResponseEntity.ok(response);
    }
}
