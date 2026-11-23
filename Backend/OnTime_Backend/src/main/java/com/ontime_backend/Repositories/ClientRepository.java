package com.ontime_backend.Repositories;

import com.ontime_backend.Models.Client;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Integer> {
}