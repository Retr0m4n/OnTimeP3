package com.ontime_backend.Services;

import com.ontime_backend.Models.Employee;
import com.ontime_backend.Repositories.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repo;

    private BCryptPasswordEncoder bcrypt = new BCryptPasswordEncoder(10);

    public Employee register(Employee employee){
        employee.setPassword(bcrypt.encode(employee.getPassword()));
        return repo.save(employee);
    }

}
