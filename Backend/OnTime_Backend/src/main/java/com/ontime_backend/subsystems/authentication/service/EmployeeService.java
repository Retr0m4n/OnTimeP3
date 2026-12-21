package com.ontime_backend.subsystems.authentication.service;

import com.ontime_backend.subsystems.authentication.model.Employee;
import com.ontime_backend.subsystems.dataaccess.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmployeeService implements EmployeeLookup {

    @Autowired
    private EmployeeRepository repo;

    private BCryptPasswordEncoder bcrypt = new BCryptPasswordEncoder(10);

    public Employee register(Employee employee){
        employee.setPassword(bcrypt.encode(employee.getPassword()));
        return repo.save(employee);
    }

    @Override
    public Optional<Employee> findEmployeeById(Long employeeId) {
        return repo.findById(employeeId);
    }
    //Method for looking employee up in DB
    public Optional<Employee> login(String username, String password) {

        Optional<Employee> employee = repo.findByUsername(username);

        if (employee.isEmpty()) {
            return Optional.empty();
        }

        if (!bcrypt.matches(password, employee.get().getPassword())) {
            return Optional.empty();
        }

        return employee;
    }

}
