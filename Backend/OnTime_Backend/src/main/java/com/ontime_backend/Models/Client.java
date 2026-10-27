package com.ontime_backend.Models;

import jakarta.persistence.*;


@Entity
@Table(name = "client")
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long clientId;

    private String name;

    public Client() {}

    public long getClientId() {
        return clientId;
    }

    public String getName() {
        return name;
    }
}
