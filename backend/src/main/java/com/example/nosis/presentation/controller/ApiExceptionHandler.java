package com.example.nosis.presentation.controller;

import com.example.nosis.domain.exception.UserNotFoundException;
import com.example.nosis.presentation.response.ApiErrorResponse;
import com.example.nosis.presentation.response.ApiFieldErrorResponse;
import jakarta.validation.ConstraintViolationException;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ApiErrorResponse> handleMethodArgumentNotValid(
      MethodArgumentNotValidException ex) {
    List<ApiFieldErrorResponse> errors =
        ex.getBindingResult().getFieldErrors().stream()
            .map(
                fieldError ->
                    new ApiFieldErrorResponse(
                        fieldError.getField(),
                        fieldError.getDefaultMessage() == null
                            ? "invalid value"
                            : fieldError.getDefaultMessage()))
            .toList();

    ApiErrorResponse response =
        new ApiErrorResponse("VALIDATION_ERROR", "Validation failed", errors);
    return ResponseEntity.badRequest().body(response);
  }

  @ExceptionHandler(ConstraintViolationException.class)
  public ResponseEntity<ApiErrorResponse> handleConstraintViolation(
      ConstraintViolationException ex) {
    List<ApiFieldErrorResponse> errors =
        ex.getConstraintViolations().stream()
            .map(
                violation ->
                    new ApiFieldErrorResponse(
                        violation.getPropertyPath().toString(), violation.getMessage()))
            .toList();

    ApiErrorResponse response =
        new ApiErrorResponse("VALIDATION_ERROR", "Validation failed", errors);
    return ResponseEntity.badRequest().body(response);
  }

  @ExceptionHandler(UserNotFoundException.class)
  public ResponseEntity<ApiErrorResponse> handleUserNotFound(UserNotFoundException ex) {
    ApiErrorResponse response = new ApiErrorResponse("USER_NOT_FOUND", ex.getMessage(), List.of());
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
  }
}
