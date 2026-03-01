package com.example.nosis.domain.service;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class UserSearchDomainServiceTest {

    private final UserSearchDomainService service = new UserSearchDomainService();

    @Test
    void normalizeNameKeyword_trimsAndHandlesNull() {
        assertThat(service.normalizeNameKeyword("  ali ")).isEqualTo("ali");
        assertThat(service.normalizeNameKeyword(null)).isEqualTo("");
    }

    @Test
    void sanitizePage_neverReturnsNegative() {
        assertThat(service.sanitizePage(-1)).isEqualTo(0);
        assertThat(service.sanitizePage(3)).isEqualTo(3);
    }

    @Test
    void sanitizeSize_appliesDefaultAndMax() {
        assertThat(service.sanitizeSize(0)).isEqualTo(UserSearchDomainService.DEFAULT_PAGE_SIZE);
        assertThat(service.sanitizeSize(999)).isEqualTo(UserSearchDomainService.MAX_PAGE_SIZE);
        assertThat(service.sanitizeSize(20)).isEqualTo(20);
    }

    @Test
    void calculateTotalPages_handlesEmptyAndRemainder() {
        assertThat(service.calculateTotalPages(0, 10)).isEqualTo(0);
        assertThat(service.calculateTotalPages(21, 10)).isEqualTo(3);
    }
}
