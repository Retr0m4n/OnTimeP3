package com.ontime_backend.Records;

import com.ontime_backend.Enums.CostType;
import com.ontime_backend.Enums.SalarySupplement;

import java.time.LocalDateTime;

public record TimeRegistrationDTO(
        Long caseId,
        LocalDateTime start,
        LocalDateTime finish,
        Double time,
        String activity,
        String internText,
        String externText,
        String reminder,
        String contactPerson,
        Integer projectNumber,
        Integer caseNumber,
        CostType costType,
        SalarySupplement salarySupplement,
        ClientDTO clientInfo,
        DrivingDTO driving

) {}
