package com.flapboard.controller;

import com.flapboard.dto.response.UserProgressResponse;
import com.flapboard.dto.response.UserResponse;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me/profile")
    public ResponseEntity<UserResponse> getProfile(@AuthenticationPrincipal UserPrincipal principal) {
        UserResponse response = userService.getCurrentUserProfile(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me/progress")
    public ResponseEntity<UserProgressResponse> getProgress(@AuthenticationPrincipal UserPrincipal principal) {
        UserProgressResponse response = userService.getUserProgress(principal);
        return ResponseEntity.ok(response);
    }
}
