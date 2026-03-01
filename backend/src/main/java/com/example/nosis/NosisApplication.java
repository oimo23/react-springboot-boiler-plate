package com.example.nosis;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.example.nosis.infrastructure.persistence.mybatis")
public class NosisApplication {

    public static void main(String[] args) {
        SpringApplication.run(NosisApplication.class, args);
    }
}
