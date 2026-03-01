package com.example.nosis.application.usecase.dto;

import java.util.List;

public record CurrentUserOutput(
    String username,
    List<String> authorities
) {
}
