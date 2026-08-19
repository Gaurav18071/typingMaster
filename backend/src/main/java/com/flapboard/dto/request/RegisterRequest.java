package com.flapboard.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

    @JsonProperty("name")
    @JsonAlias({"displayName"})
    @Size(min = 2, max = 50, message = "Name must be between 2 and 50 characters")
    private String name;

    @JsonProperty("displayName")
    @JsonAlias({"name"})
    private String displayName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100, message = "Password must be at least 6 characters")
    private String password;

    public RegisterRequest() {
    }

    public RegisterRequest(String displayName, String email, String password) {
        this.displayName = displayName;
        this.name = displayName;
        this.email = email;
        this.password = password;
    }

    public String getName() {
        return name != null && !name.trim().isEmpty() ? name : displayName;
    }

    public void setName(String name) {
        this.name = name;
        if (this.displayName == null) {
            this.displayName = name;
        }
    }

    public String getDisplayName() {
        return displayName != null && !displayName.trim().isEmpty() ? displayName : name;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
        if (this.name == null) {
            this.name = displayName;
        }
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
