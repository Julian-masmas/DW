package com.epw.activities.dto;

import com.epw.activities.entity.Role;

public class AuthResponse {
    
    private String token;
    private String username;
    private String role;
    private Integer roleId;

    public AuthResponse(String token, String username, Role role) {
        this.token = token;
        this.username = username;
        this.role = role.name();
        this.roleId = role.getId();
    }

    public String getToken() {
        return token;
    }

    public String getUsername() {
        return username;
    }

    public String getRole() {
        return role;
    }

    public Integer getRoleId() {
        return roleId;
    }
}
