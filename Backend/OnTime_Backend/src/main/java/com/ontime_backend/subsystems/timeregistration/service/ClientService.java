package com.ontime_backend.subsystems.timeregistration.service;

import com.ontime_backend.subsystems.timeregistration.model.Client;
import com.ontime_backend.subsystems.dataaccess.repository.ClientRepository;
import com.ontime_backend.subsystems.dataaccess.repository.TimeRegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    @Autowired
    private ClientRepository clientRepo;

    
    public Client create(Client client) {
        return clientRepo.save(client);
    }

    public List<Client> getAll() {
        return clientRepo.findAll();
    }

    public Optional<Client> getById(long id) {
        return clientRepo.findById(id);
    }

    public Client updateReminder(long id, LocalDate reminder) {
        Client client = clientRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Client not found"));
        client.setReminder(reminder);
        return clientRepo.save(client);
    }


}