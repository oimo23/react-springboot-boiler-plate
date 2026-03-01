package com.example.nosis.application.usecase;

import com.example.nosis.application.usecase.dto.CurrentUserOutput;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GetCurrentUserUseCase {

    public CurrentUserOutput execute(String username, List<String> authorities) {
        return new CurrentUserOutput(username, authorities);
    }
}
