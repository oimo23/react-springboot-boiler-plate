package com.example.nosis.presentation.response;

import java.util.List;

public record UsersPageResponse(
    List<UserSummaryResponse> items,
    int page,
    int size,
    long totalElements,
    int totalPages
) {
}
