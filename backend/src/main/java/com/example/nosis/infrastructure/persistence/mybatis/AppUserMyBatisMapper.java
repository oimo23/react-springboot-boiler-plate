package com.example.nosis.infrastructure.persistence.mybatis;

import com.example.nosis.domain.model.AppUser;
import java.util.List;
import org.apache.ibatis.annotations.Param;

public interface AppUserMyBatisMapper {
  AppUser findByUsername(String username);

  List<AppUser> findUsersByName(
      @Param("name") String name, @Param("limit") int limit, @Param("offset") int offset);

  long countUsersByName(@Param("name") String name);

  int updateUserName(@Param("id") Long id, @Param("name") String name);
}
