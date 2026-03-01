package com.example.nosis.presentation.controller;

import com.example.nosis.application.usecase.GetCurrentUserUseCase;
import com.example.nosis.application.usecase.dto.CurrentUserOutput;
import com.example.nosis.presentation.response.AuthorityResponse;
import com.example.nosis.presentation.response.MeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class MeController {

    private final GetCurrentUserUseCase getCurrentUserUseCase;

    @GetMapping("/api/me")
    public MeResponse me(Authentication authentication) {
        List<String> authorities = authentication.getAuthorities().stream()
            .map(grantedAuthority -> grantedAuthority.getAuthority())
            .toList();

        CurrentUserOutput output = getCurrentUserUseCase.execute(authentication.getName(), authorities);
        List<AuthorityResponse> responseAuthorities = output.authorities().stream()
            .map(AuthorityResponse::new)
            .toList();

        return new MeResponse(output.username(), responseAuthorities);
    }
}
