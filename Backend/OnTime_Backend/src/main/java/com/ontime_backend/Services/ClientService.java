package com.ontime_backend.Services;

import com.ontime_backend.Models.Client;
import com.ontime_backend.Repositories.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    @Autowired
    private ClientRepository repo;
    
    public Client create(Client client) {
        return repo.save(client);
    }

    public List<Client> getAll() {
        return repo.findAll();
    }

    public Optional<Client> getById(long id) {
        return repo.findById(id);
    }
}