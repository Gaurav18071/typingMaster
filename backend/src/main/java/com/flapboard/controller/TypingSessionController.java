package com.flapboard.controller;

import com.flapboard.dto.request.CreateTypingSessionRequest;
import com.flapboard.dto.response.TypingSessionResponse;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.TypingSessionService;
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
public class TypingSessionController {

    private final TypingSessionService typingSessionService;

    public TypingSessionController(TypingSessionService typingSessionService) {
        this.typingSessionService = typingSessionService;
    }

    @PostMapping
    public ResponseEntity<TypingSessionResponse> createSession(
            @Valid @RequestBody CreateTypingSessionRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        TypingSessionResponse response = typingSessionService.createSession(request, principal);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getSessions(
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false, defaultValue = "20") Integer size,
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
    public ResponseEntity<TypingSessionResponse> getSessionById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        TypingSessionResponse response = typingSessionService.getSessionById(id, principal);
        return ResponseEntity.ok(response);
    }
}
