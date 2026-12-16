package com.ontime_backend.subsystems.authentication.controller;

import com.ontime_backend.subsystems.authentication.model.Employee;
import com.ontime_backend.subsystems.authentication.dto.LoginRequest;
import com.ontime_backend.subsystems.authentication.service.EmployeeService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequestMapping("/employee")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public Employee register(@RequestBody Employee employee) {
        return service.register(employee);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request, HttpSession session) {

        Optional<Employee> employee =
                service.login(
                        request.username(),
                        request.password()
                );

        if (employee.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Wrong username or password");
        }

        session.setAttribute("employeeId",
                employee.get().getEmployeeID());

        return ResponseEntity.ok("Login successful");


    }
    //funktion til at logge ud, som sletter session og cookie i browseren
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate(); // Afslutter den aktuelle session
        return ResponseEntity.ok("Logout successful");
    }

}