package com.ontime_backend.Controllers;

import com.ontime_backend.Models.TimeRegistration;
import com.ontime_backend.Services.TimeRegistrationService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/time-registrations")
public class TimeRegistrationController {

    //implementing service-layer
    private final TimeRegistrationService service;

    public TimeRegistrationController(TimeRegistrationService service) {
        this.service = service;
    }


    @PostMapping("/addTimeregistration")
    public ResponseEntity<?> createRegistration(@RequestBody TimeRegistration request, HttpSession session) {

        Long employeeId = (Long) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("You must be logged in");
        }
        // Send data videre til servicen
        TimeRegistration registration =
                service.createRegistration(request, employeeId);

        return ResponseEntity.ok(registration);

    }

    @GetMapping("/myRegistrations")
    public ResponseEntity<?> getMyRegistrations(HttpSession session) {

        Long employeeId = (Long) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("You must be logged in");
        }

        List<TimeRegistration> registrations =
                service.getRegistrationsByEmployee(employeeId);

        return ResponseEntity.ok(registrations);
    }
}
