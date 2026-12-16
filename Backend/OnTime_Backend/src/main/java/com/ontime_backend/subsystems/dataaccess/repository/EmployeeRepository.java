package com.ontime_backend.subsystems.dataaccess.repository;

import com.ontime_backend.subsystems.authentication.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    Optional<Employee> findByUsername(String username);
}