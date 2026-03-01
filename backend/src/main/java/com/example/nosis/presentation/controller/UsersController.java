package com.example.nosis.presentation.controller;

import com.example.nosis.application.usecase.ListUsersUseCase;
import com.example.nosis.application.usecase.dto.UserListPageOutput;
import com.example.nosis.presentation.response.UserSummaryResponse;
import com.example.nosis.presentation.response.UsersPageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class UsersController {

    private final ListUsersUseCase listUsersUseCase;

    @GetMapping("/api/users")
    public UsersPageResponse users(
        @RequestParam(required = false) String name,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        UserListPageOutput output = listUsersUseCase.execute(name, page, size);
        List<UserSummaryResponse> items = output.items().stream()
            .map(item -> new UserSummaryResponse(
                item.id(),
                item.name(),
                item.username(),
                item.enabled(),
                item.role()
            ))
            .toList();

        return new UsersPageResponse(
            items,
            output.page(),
            output.size(),
            output.totalElements(),
            output.totalPages()
        );
    }
}
