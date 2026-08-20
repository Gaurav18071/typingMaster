package com.flapboard.ai.controller;

import com.flapboard.ai.dto.AiAnalysisRequest;
import com.flapboard.ai.dto.AiCoachResponse;
import com.flapboard.ai.service.AiCoachService;
import com.flapboard.security.UserPrincipal;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AiCoachController {

    private final AiCoachService aiCoachService;

    public AiCoachController(AiCoachService aiCoachService) {
        this.aiCoachService = aiCoachService;
    }

    @PostMapping("/typing-analysis")
    public ResponseEntity<AiCoachResponse> analyzeTyping(
            @RequestBody(required = false) AiAnalysisRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        if (request == null) {
            request = new AiAnalysisRequest();
        }
        AiCoachResponse response = aiCoachService.analyzeSession(request, principal);
        return ResponseEntity.ok(response);
    }
}
