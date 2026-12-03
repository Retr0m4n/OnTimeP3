package com.ontime_backend.Repositories;

import com.ontime_backend.Models.TimeRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TimeRegistrationRepository extends JpaRepository<TimeRegistration,Long> {
    List<TimeRegistration> findByEmployee_EmployeeID(Long employeeId);
}
