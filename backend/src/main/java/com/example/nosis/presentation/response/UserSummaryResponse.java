package com.example.nosis.presentation.response;

public record UserSummaryResponse(
    Long id,
    String name,
    String username,
    boolean enabled,
    String role
) {
}
