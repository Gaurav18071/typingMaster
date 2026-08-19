package com.flapboard.dto.response;

import com.flapboard.entity.Role;
import java.time.Instant;

public class UserResponse {

    private Long id;
    private String name;
    private String displayName;
    private String email;
    private Role role = Role.USER;
    private Instant createdAt;

    public UserResponse() {
    }

    public UserResponse(Long id, String displayName, String email, Instant createdAt) {
        this(id, displayName, email, Role.USER, createdAt);
    }

    public UserResponse(Long id, String name, String email, Role role, Instant createdAt) {
        this.id = id;
        this.name = name;
        this.displayName = name;
        this.email = email;
        this.role = role != null ? role : Role.USER;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name != null ? name : displayName;
    }

    public void setName(String name) {
        this.name = name;
        this.displayName = name;
    }

    public String getDisplayName() {
        return displayName != null ? displayName : name;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
        this.name = displayName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
