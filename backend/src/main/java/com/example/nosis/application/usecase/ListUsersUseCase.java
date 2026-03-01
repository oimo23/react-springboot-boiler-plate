package com.example.nosis.application.usecase;

import com.example.nosis.application.usecase.dto.UserListPageOutput;
import com.example.nosis.application.usecase.dto.UserSummaryOutput;
import com.example.nosis.domain.service.UserSearchDomainService;
import com.example.nosis.infrastructure.repository.AppUserRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ListUsersUseCase {

  private final AppUserRepository appUserRepository;
  private final UserSearchDomainService userSearchDomainService = new UserSearchDomainService();

  public UserListPageOutput execute(String name, int page, int size) {
    String normalizedName = userSearchDomainService.normalizeNameKeyword(name);
    int safePage = userSearchDomainService.sanitizePage(page);
    int safeSize = userSearchDomainService.sanitizeSize(size);
    int offset = safePage * safeSize;

    List<UserSummaryOutput> items =
        appUserRepository.findUsersByName(normalizedName, safeSize, offset).stream()
            .map(
                user ->
                    new UserSummaryOutput(
                        user.getId(),
                        user.resolveDisplayName(),
                        user.getUsername(),
                        user.isEnabled(),
                        user.getRole()))
            .toList();

    long totalElements = appUserRepository.countUsersByName(normalizedName);
    int totalPages = userSearchDomainService.calculateTotalPages(totalElements, safeSize);

    return new UserListPageOutput(items, safePage, safeSize, totalElements, totalPages);
  }
}
