package com.ontime_backend.subsystems.timeregistration.dto;

public record DrivingDTO(
        Long id,
        String address1,
        String address2,
        double distanceKm
) {}
