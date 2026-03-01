package com.example.nosis.application.usecase;

import com.example.nosis.application.usecase.dto.UserCredentialsOutput;
import com.example.nosis.application.usecase.repository.UserRepository;
import com.example.nosis.domain.exception.UserNotFoundException;
import com.example.nosis.domain.model.AppUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoadUserCredentialsUseCase {

  private final UserRepository userRepository;

  public UserCredentialsOutput execute(String username) {
    AppUser appUser =
        userRepository
            .findByUsername(username)
            .orElseThrow(() -> new UserNotFoundException(username));

    return new UserCredentialsOutput(
        appUser.getUsername(), appUser.getPassword(), appUser.isEnabled(), appUser.getRole());
  }
}
