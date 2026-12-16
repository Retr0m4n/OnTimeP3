package com.ontime_backend.subsystems.timeregistration.controller;

import com.ontime_backend.subsystems.timeregistration.model.Client;
import com.ontime_backend.subsystems.timeregistration.service.ClientService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/clients")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
public class ClientController {

    private final ClientService service;

    public ClientController(ClientService service) {
        this.service = service;
    }

    @PostMapping("/addClient")
    public Client create(@RequestBody Client client) {
        return service.create(client);
    }

    @GetMapping("/getAllInfo")
    public List<Client> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}/reminder")
    public ResponseEntity<Client> updateReminder(@PathVariable long id, @RequestBody ReminderRequest request) {
        return ResponseEntity.ok(service.updateReminder(id, request.reminder()));
    }

    public record ReminderRequest(LocalDate reminder) {}

    @GetMapping("/{id}")
    public ResponseEntity<Client> getById(@PathVariable long id) {
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}