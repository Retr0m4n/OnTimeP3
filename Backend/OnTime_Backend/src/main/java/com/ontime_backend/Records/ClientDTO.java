package com.ontime_backend.Records;

public record ClientDTO(
        Long clientID,
        String name,
        String address,
        String contactInformation
) {}
