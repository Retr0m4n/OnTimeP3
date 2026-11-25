package com.ontime_backend.Models;


import com.ontime_backend.Enums.CostType;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class TimeRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long caseID;


    private Double time;

    private LocalDateTime start;
    private LocalDateTime finish;

    private String contactPerson;

    @Enumerated(EnumType.STRING)
    private CostType costType;

    private String salarySupplement;
    private String activity;
    private String internText;


    @ManyToOne
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;


    @ManyToOne
    @JoinColumn(name = "client_id", nullable = true)
    private Client clientInfo;

    public Client getClientInfo() {
        return clientInfo;
    }

    public void setClientInfo(Client clientInfo) {
        this.clientInfo = clientInfo;
    }

}
