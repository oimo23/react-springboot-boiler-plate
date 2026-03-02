package com.example.nosis.presentation.response;

import java.util.List;

public record ApiErrorResponse(String code, String message, List<ApiFieldErrorResponse> errors) {}
