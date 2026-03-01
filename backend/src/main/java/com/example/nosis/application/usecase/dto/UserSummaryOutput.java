package com.example.nosis.application.usecase.dto;

public record UserSummaryOutput(
    Long id,
    String name,
    String username,
    boolean enabled,
    String role
) {
}
