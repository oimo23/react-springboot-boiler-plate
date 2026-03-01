package com.example.nosis.tools;

import com.example.nosis.NosisApplication;
import java.util.Map;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

public final class UserSeederApplication {

  private UserSeederApplication() {}

  public static void main(String[] args) {
    ConfigurableApplicationContext context =
        new SpringApplicationBuilder(NosisApplication.class)
            .web(WebApplicationType.NONE)
            .profiles("seed")
            .properties(Map.of("app.seed.enabled", "true"))
            .run(args);

    int exitCode = SpringApplication.exit(context);
    System.exit(exitCode);
  }
}
