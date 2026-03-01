package com.example.nosis.infrastructure.security;

import com.example.nosis.application.usecase.LoadUserCredentialsUseCase;
import com.example.nosis.application.usecase.dto.UserCredentialsOutput;
import com.example.nosis.domain.exception.UserNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MyBatisUserDetailsService implements UserDetailsService {

    private final LoadUserCredentialsUseCase loadUserCredentialsUseCase;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        try {
            UserCredentialsOutput credentials = loadUserCredentialsUseCase.execute(username);
            return new User(
                credentials.username(),
                credentials.password(),
                credentials.enabled(),
                true,
                true,
                true,
                List.of(new SimpleGrantedAuthority(credentials.role()))
            );
        } catch (UserNotFoundException e) {
            throw new UsernameNotFoundException(e.getMessage(), e);
        }
    }
}
