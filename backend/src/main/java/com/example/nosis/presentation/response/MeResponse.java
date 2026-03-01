package com.example.nosis.presentation.response;

import java.util.List;

public record MeResponse(
    String username,
    List<AuthorityResponse> authorities
) {
}
