package com.example.nosis.domain.model;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class AppUserTest {

    @Test
    void resolveDisplayName_usesTrimmedNameWhenPresent() {
        AppUser user = new AppUser();
        user.setName("  Alice Tanaka  ");
        user.setUsername("alice");

        assertThat(user.resolveDisplayName()).isEqualTo("Alice Tanaka");
    }

    @Test
    void resolveDisplayName_fallsBackToUsernameWhenNameIsBlank() {
        AppUser user = new AppUser();
        user.setName("   ");
        user.setUsername("alice");

        assertThat(user.resolveDisplayName()).isEqualTo("alice");
    }
}
