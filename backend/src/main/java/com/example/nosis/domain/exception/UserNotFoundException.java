package com.example.nosis.domain.exception;

public class UserNotFoundException extends RuntimeException {
  public UserNotFoundException(String username) {
    super("User not found: " + username);
  }

  public static UserNotFoundException forUserId(Long id) {
    return new UserNotFoundException("id=" + id);
  }
}
