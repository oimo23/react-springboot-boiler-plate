package com.example.nosis.presentation.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateUserNameRequest(
    @NotBlank(message = "name must not be blank")
        @Size(max = 100, message = "name must be less than or equal to 100 characters")
        String name) {}
