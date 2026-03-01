package com.example.nosis.infrastructure.seed;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.BatchPreparedStatementSetter;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
@ConditionalOnProperty(prefix = "app.seed", name = "enabled", havingValue = "true")
public class UserSeederRunner implements ApplicationRunner {

  private static final Logger log = LoggerFactory.getLogger(UserSeederRunner.class);
  private static final String ROLE_USER = "ROLE_USER";
  private static final int BATCH_SIZE = 200;
  private static final BCryptPasswordEncoder PASSWORD_ENCODER = new BCryptPasswordEncoder();

  private final JdbcTemplate jdbcTemplate;

  @Value("${app.seed.user-count:1000}")
  private int userCount;

  @Value("${app.seed.username-prefix:seed_user_}")
  private String usernamePrefix;

  @Value("${app.seed.default-password:password}")
  private String defaultPassword;

  @Value("${app.seed.reset-existing:true}")
  private boolean resetExisting;

  @Override
  @Transactional
  public void run(ApplicationArguments args) {
    if (userCount <= 0) {
      log.info("Skip seeding because app.seed.user-count <= 0");
      return;
    }

    Faker faker = new Faker(Locale.JAPANESE);
    String encodedPassword = PASSWORD_ENCODER.encode(defaultPassword);

    if (resetExisting) {
      int deleted =
          jdbcTemplate.update("DELETE FROM app_user WHERE username LIKE ?", usernamePrefix + "%");
      log.info("Deleted existing seeded users: {}", deleted);
    }

    String sql =
        """
        INSERT INTO app_user (name, username, password, enabled, role)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (username) DO UPDATE
        SET name = EXCLUDED.name,
            password = EXCLUDED.password,
            enabled = EXCLUDED.enabled,
            role = EXCLUDED.role
        """;

    for (int start = 0; start < userCount; start += BATCH_SIZE) {
      final int batchStart = start;
      final int batchCount = Math.min(BATCH_SIZE, userCount - batchStart);

      jdbcTemplate.batchUpdate(
          sql,
          new BatchPreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps, int i) throws SQLException {
              int sequence = batchStart + i + 1;
              String username = usernamePrefix + String.format("%04d", sequence);
              String name = faker.name().fullName();
              boolean enabled = ThreadLocalRandom.current().nextInt(100) < 95;

              ps.setString(1, name);
              ps.setString(2, username);
              ps.setString(3, encodedPassword);
              ps.setBoolean(4, enabled);
              ps.setString(5, ROLE_USER);
            }

            @Override
            public int getBatchSize() {
              return batchCount;
            }
          });
    }

    log.info(
        "Seeded users: {} (prefix: {}, defaultPassword: {})",
        userCount,
        usernamePrefix,
        defaultPassword);
  }
}
