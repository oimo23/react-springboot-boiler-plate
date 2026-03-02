package com.example.nosis.application.usecase;

import com.example.nosis.application.usecase.dto.UserNameUpdateOutput;
import com.example.nosis.application.usecase.repository.UserRepository;
import com.example.nosis.domain.exception.UserNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UpdateUserNameUseCase {

  private final UserRepository userRepository;

  public UserNameUpdateOutput execute(Long id, String name) {
    String normalizedName = name.trim();
    int updatedRows = userRepository.updateUserName(id, normalizedName);
    if (updatedRows == 0) {
      throw UserNotFoundException.forUserId(id);
    }
    return new UserNameUpdateOutput(id, normalizedName);
  }
}
