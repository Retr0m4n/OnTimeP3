package com.ontime_backend.subsystems.dataaccess.repository;

import com.ontime_backend.subsystems.timeregistration.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClientRepository extends JpaRepository<Client, Long> {

    Optional<Client> findByClientName(String clientName);
}
