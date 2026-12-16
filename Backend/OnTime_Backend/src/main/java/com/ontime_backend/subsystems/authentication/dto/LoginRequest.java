package com.ontime_backend.subsystems.authentication.dto;

//Being used to store the login request from employee
public record LoginRequest(
            String username,
            String password
    ) {}

