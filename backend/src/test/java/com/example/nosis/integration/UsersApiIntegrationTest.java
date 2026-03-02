package com.example.nosis.integration;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

@Testcontainers
@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {"spring.docker.compose.enabled=false"})
class UsersApiIntegrationTest {

  @Container
  static PostgreSQLContainer<?> postgres =
      new PostgreSQLContainer<>("postgres:16-alpine")
          .withDatabaseName("nosisdb")
          .withUsername("nosis")
          .withPassword("nosispass");

  @DynamicPropertySource
  static void registerProperties(DynamicPropertyRegistry registry) {
    registry.add("spring.datasource.url", postgres::getJdbcUrl);
    registry.add("spring.datasource.username", postgres::getUsername);
    registry.add("spring.datasource.password", postgres::getPassword);
    registry.add("spring.datasource.driver-class-name", postgres::getDriverClassName);
  }

  @Autowired private MockMvc mockMvc;

  @Test
  void usersApi_returnsPagedUsersFilteredByName() throws Exception {
    mockMvc
        .perform(
            get("/api/users")
                .param("name", "ali")
                .param("page", "0")
                .param("size", "2")
                .with(httpBasic("admin", "password")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1))
        .andExpect(jsonPath("$.totalPages").value(1))
        .andExpect(jsonPath("$.items[0].name").value("Alice Tanaka"))
        .andExpect(jsonPath("$.items[0].username").value("alice"));
  }

  @Test
  void updateUserNameApi_returnsUpdatedName() throws Exception {
    mockMvc
        .perform(
            put("/api/users/{id}/name", 1)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"  山田 太郎  \"}")
                .with(httpBasic("admin", "password")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.id").value(1))
        .andExpect(jsonPath("$.name").value("山田 太郎"));
  }

  @Test
  void updateUserNameApi_returnsValidationErrorWhenNameIsBlank() throws Exception {
    mockMvc
        .perform(
            put("/api/users/{id}/name", 1)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"   \"}")
                .with(httpBasic("admin", "password")))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"));
  }
}
