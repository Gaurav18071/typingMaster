package com.flapboard.controller;

import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.response.ErrorResponse;
import com.flapboard.dto.response.TypingSessionResponse;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.TypingSessionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/typing/sessions")
@Tag(name = "Typing Sessions", description = "Endpoints for creating and retrieving persistent typing performance sessions")
public class TypingSessionController {

    private final TypingSessionService typingSessionService;

    public TypingSessionController(TypingSessionService typingSessionService) {
        this.typingSessionService = typingSessionService;
    }

    @PostMapping
    @Operation(summary = "Record typing session", description = "Stores a completed typing test session with metrics, error clusters, and weakness profiles.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Session created successfully",
                    content = @Content(schema = @Schema(implementation = TypingSessionResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid session metrics or validation failure",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized - authentication required",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<TypingSessionResponse> createSession(
            @Valid @RequestBody CreateTypingSessionRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        TypingSessionResponse response = typingSessionService.createSession(request, principal);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Get user typing sessions", description = "Retrieves recent typing sessions for the authenticated user, optionally paginated.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Sessions retrieved successfully"),
            @ApiResponse(responseCode = "401", description = "Unauthorized - authentication required",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> getSessions(
            @Parameter(description = "Zero-based page index (optional for pagination)") @RequestParam(required = false) Integer page,
            @Parameter(description = "Page size (default: 20)") @RequestParam(required = false, defaultValue = "20") Integer size,
            @AuthenticationPrincipal UserPrincipal principal) {
        if (page != null) {
            Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "completedAt"));
            Page<TypingSessionResponse> pagedResponse = typingSessionService.getUserSessionsPaged(principal, pageable);
            return ResponseEntity.ok(pagedResponse);
        } else {
            List<TypingSessionResponse> listResponse = typingSessionService.getUserSessions(principal);
            return ResponseEntity.ok(listResponse);
        }
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get session by ID", description = "Retrieves a specific typing session by ID. Strict IDOR check ensures user ownership.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Session retrieved",
                    content = @Content(schema = @Schema(implementation = TypingSessionResponse.class))),
            @ApiResponse(responseCode = "403", description = "Forbidden - session belongs to another user",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Session not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<TypingSessionResponse> getSessionById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        TypingSessionResponse response = typingSessionService.getSessionById(id, principal);
        return ResponseEntity.ok(response);
    }
}
