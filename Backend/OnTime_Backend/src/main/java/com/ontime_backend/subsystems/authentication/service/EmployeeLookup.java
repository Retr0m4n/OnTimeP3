package com.ontime_backend.subsystems.authentication.service;

import com.ontime_backend.subsystems.authentication.model.Employee;

import java.util.Optional;

/** Interface offered by authentication for other subsystems that need employee data. */
public interface EmployeeLookup {
    Optional<Employee> findEmployeeById(Long employeeId);
}
