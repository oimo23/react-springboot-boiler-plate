package com.example.nosis.application.usecase.repository;

import com.example.nosis.domain.model.AppUser;
import java.util.List;
import java.util.Optional;

public interface UserRepository {

  Optional<AppUser> findByUsername(String username);

  List<AppUser> findUsersByName(String name, int limit, int offset);

  long countUsersByName(String name);

  int updateUserName(Long id, String name);
}
