package com.example.nosis.application.usecase.dto;

public record UserCredentialsOutput(
    String username,
    String password,
    boolean enabled,
    String role
) {
}
