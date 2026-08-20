package com.flapboard.controller;

import com.flapboard.dto.response.ErrorResponse;
import com.flapboard.dto.response.UserProgressResponse;
import com.flapboard.dto.response.UserResponse;
import com.flapboard.security.UserPrincipal;
import com.flapboard.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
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

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "Endpoints for retrieving current user profile and progress summaries")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me/profile")
    @Operation(summary = "Get user profile", description = "Retrieves user identity and account creation metadata.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Profile retrieved",
                    content = @Content(schema = @Schema(implementation = UserResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<UserResponse> getProfile(@AuthenticationPrincipal UserPrincipal principal) {
        UserResponse response = userService.getCurrentUserProfile(principal);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me/progress")
    @Operation(summary = "Get user progress summary", description = "Retrieves overall test count, average WPM, and accuracy summary.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Progress summary retrieved",
                    content = @Content(schema = @Schema(implementation = UserProgressResponse.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<UserProgressResponse> getProgress(@AuthenticationPrincipal UserPrincipal principal) {
        UserProgressResponse response = userService.getUserProgress(principal);
        return ResponseEntity.ok(response);
    }
}
