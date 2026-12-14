package com.ontime_backend.Records;

//Being used to store the login request from employee
public record LoginRequest(
            String username,
            String password
    ) {}

