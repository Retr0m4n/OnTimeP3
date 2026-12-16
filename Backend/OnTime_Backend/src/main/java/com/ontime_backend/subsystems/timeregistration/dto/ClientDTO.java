package com.ontime_backend.subsystems.timeregistration.dto;

import java.time.LocalDate;

public record ClientDTO(
        Long clientID,
        String name,
        String address,
        String contactInformation,
        LocalDate reminder
) {}
