package com.example.nosis.infrastructure.repository;

import com.example.nosis.application.usecase.repository.UserRepository;
import com.example.nosis.domain.model.AppUser;
import com.example.nosis.infrastructure.persistence.mybatis.AppUserMyBatisMapper;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

@Repository
@RequiredArgsConstructor
public class AppUserRepository implements UserRepository {

  private final AppUserMyBatisMapper appUserMyBatisMapper;

  @Override
  public Optional<AppUser> findByUsername(String username) {
    return Optional.ofNullable(appUserMyBatisMapper.findByUsername(username));
  }

  @Override
  public List<AppUser> findUsersByName(String name, int limit, int offset) {
    return appUserMyBatisMapper.findUsersByName(name, limit, offset);
  }

  @Override
  public long countUsersByName(String name) {
    return appUserMyBatisMapper.countUsersByName(name);
  }

  @Override
  public int updateUserName(Long id, String name) {
    return appUserMyBatisMapper.updateUserName(id, name);
  }
}
