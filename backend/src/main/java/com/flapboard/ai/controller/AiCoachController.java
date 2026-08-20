package com.flapboard.ai.controller;

import com.flapboard.ai.dto.AiAnalysisRequest;
import com.flapboard.ai.dto.AiCoachResponse;
import com.flapboard.ai.service.AiCoachService;
import com.flapboard.dto.response.ErrorResponse;
import com.flapboard.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@Tag(name = "AI Typing Coach", description = "Endpoints for LLM-powered and deterministic typing performance intelligence")
public class AiCoachController {

    private final AiCoachService aiCoachService;

    public AiCoachController(AiCoachService aiCoachService) {
        this.aiCoachService = aiCoachService;
    }

    @PostMapping(value = "/typing-analysis", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Analyze typing performance", description = "Generates structured performance coaching analysis using LLM or deterministic fallback.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Coaching analysis generated",
                    content = @Content(schema = @Schema(implementation = AiCoachResponse.class))),
            @ApiResponse(responseCode = "403", description = "Forbidden - session belongs to another user",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Session not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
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
