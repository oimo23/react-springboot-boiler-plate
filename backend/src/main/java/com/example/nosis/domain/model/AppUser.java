package com.example.nosis.domain.model;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AppUser {
    private Long id;
    private String name;
    private String username;
    private String password;
    private boolean enabled;
    private String role;

    public String resolveDisplayName() {
        if (name != null && !name.isBlank()) {
            return name.trim();
        }
        return username;
    }
}
