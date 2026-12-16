package com.ontime_backend.subsystems.timeregistration.dto;

import com.ontime_backend.subsystems.timeregistration.enums.CostType;
import com.ontime_backend.subsystems.timeregistration.enums.SalarySupplement;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;

public record TimeRegistrationDTO(
        Long caseId,
        LocalDateTime start,
        LocalDateTime finish,
        Double time,
        String internText,
        String externText,
        String contactPerson,
        Integer projectNumber,
        @JsonProperty("case") String caseName,
        CostType costType,
        SalarySupplement salarySupplement,
        ClientDTO clientInfo,
        DrivingDTO driving

) {}
