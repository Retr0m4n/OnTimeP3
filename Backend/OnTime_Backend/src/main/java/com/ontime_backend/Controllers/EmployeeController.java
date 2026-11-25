package com.ontime_backend.Controllers;

import com.ontime_backend.Models.Employee;
import com.ontime_backend.Services.EmployeeService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/employee")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public Employee register(@RequestBody Employee employee) {
        return service.register(employee);
    }


}
