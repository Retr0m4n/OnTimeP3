package com.ontime_backend.Records;

import java.time.LocalDate;

public record ClientDTO(
        Long clientID,
        String name,
        String address,
        String contactInformation,
        LocalDate reminder
) {}
