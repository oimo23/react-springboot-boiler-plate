package com.example.nosis.application.usecase;

import com.example.nosis.application.usecase.dto.CurrentUserOutput;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class GetCurrentUserUseCase {

  public CurrentUserOutput execute(String username, List<String> authorities) {
    return new CurrentUserOutput(username, authorities);
  }
}
