package com.example.nosis.presentation.controller;

import com.example.nosis.application.usecase.ListUsersUseCase;
import com.example.nosis.application.usecase.UpdateUserNameUseCase;
import com.example.nosis.application.usecase.dto.UserListPageOutput;
import com.example.nosis.application.usecase.dto.UserNameUpdateOutput;
import com.example.nosis.presentation.request.UpdateUserNameRequest;
import com.example.nosis.presentation.response.UserNameUpdateResponse;
import com.example.nosis.presentation.response.UserSummaryResponse;
import com.example.nosis.presentation.response.UsersPageResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@Validated
public class UsersController {

  private final ListUsersUseCase listUsersUseCase;
  private final UpdateUserNameUseCase updateUserNameUseCase;

  @GetMapping("/api/users")
  public UsersPageResponse users(
      @RequestParam(required = false) String name,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "10") int size) {
    UserListPageOutput output = listUsersUseCase.execute(name, page, size);
    List<UserSummaryResponse> items =
        output.items().stream()
            .map(
                item ->
                    new UserSummaryResponse(
                        item.id(), item.name(), item.username(), item.enabled(), item.role()))
            .toList();

    return new UsersPageResponse(
        items, output.page(), output.size(), output.totalElements(), output.totalPages());
  }

  @PutMapping("/api/users/{id}/name")
  public UserNameUpdateResponse updateName(
      @PathVariable @Positive(message = "id must be positive") Long id,
      @Valid @RequestBody UpdateUserNameRequest request) {
    UserNameUpdateOutput output = updateUserNameUseCase.execute(id, request.name());
    return new UserNameUpdateResponse(output.id(), output.name());
  }
}
