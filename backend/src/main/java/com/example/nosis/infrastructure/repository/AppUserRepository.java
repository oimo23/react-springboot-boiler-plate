package com.example.nosis.infrastructure.repository;

import com.example.nosis.domain.model.AppUser;
import com.example.nosis.infrastructure.persistence.mybatis.AppUserMyBatisMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class AppUserRepository {

    private final AppUserMyBatisMapper appUserMyBatisMapper;

    public Optional<AppUser> findByUsername(String username) {
        return Optional.ofNullable(appUserMyBatisMapper.findByUsername(username));
    }

    public List<AppUser> findUsersByName(String name, int limit, int offset) {
        return appUserMyBatisMapper.findUsersByName(name, limit, offset);
    }

    public long countUsersByName(String name) {
        return appUserMyBatisMapper.countUsersByName(name);
    }
}
