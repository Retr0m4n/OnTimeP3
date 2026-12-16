package com.ontime_backend.subsystems.timeregistration.controller;

import com.ontime_backend.subsystems.timeregistration.model.TimeRegistration;
import com.ontime_backend.subsystems.timeregistration.service.TimeRegistrationService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/time-registrations")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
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
        service.createRegistration(request, employeeId);

        return ResponseEntity.ok("TimeRegistration has been saved");

    }

    @GetMapping("/myRegistrations")
    public ResponseEntity<?> getMyRegistrations(HttpSession session) {

        Long employeeId = (Long) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("You must be logged in");
        }

        return ResponseEntity.ok(
                service.getRegistrationsByEmployee(employeeId)
        );
    }
    //endpoint til redigering af registrering:
    @PutMapping("/update/{caseID}")
    public ResponseEntity<?> updateRegistration(@PathVariable Long caseID, @RequestBody TimeRegistration registration, HttpSession session) {

        // Kontrollerer om medarbejderen er logget ind
        Long employeeId = (Long) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("You must be logged in");
        }

        TimeRegistration updated =
                service.updateRegistration(caseID, registration, employeeId);

        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/delete/{caseId}")
    public ResponseEntity<Void> deleteRegistration(
            @PathVariable Long caseId,
            HttpSession session) {

        // Hent den indloggede medarbejder
        Long employeeId = (Long) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Send sletteanmodningen videre til servicen
        service.deleteRegistration(caseId, employeeId);

        return ResponseEntity.noContent().build();
    }
}
