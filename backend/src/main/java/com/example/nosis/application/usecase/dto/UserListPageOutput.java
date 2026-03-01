package com.example.nosis.application.usecase.dto;

import java.util.List;

public record UserListPageOutput(
    List<UserSummaryOutput> items,
    int page,
    int size,
    long totalElements,
    int totalPages
) {
}
