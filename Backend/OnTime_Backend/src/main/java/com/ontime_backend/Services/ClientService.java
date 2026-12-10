package com.ontime_backend.Services;

import com.ontime_backend.Models.Client;
import com.ontime_backend.Repositories.ClientRepository;
import com.ontime_backend.Repositories.TimeRegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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


}