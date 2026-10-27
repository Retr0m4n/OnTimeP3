package com.ontime_backend.Models;
import com.ontime_backend.Enums.SalarySupplement;
import com.ontime_backend.Enums.CostType;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@Table(name = "time_registration")
public abstract class TimeRegistration {

    //Primary key
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long caseID;

    //Foregin key that refers to the employee_id from Employee
    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    //Foregin key that refers to the client_id from Client
    @ManyToOne(optional = false)
    @JoinColumn(name = "client_id", nullable = true)
    private Client clientInfo;

    @OneToOne(
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @JoinColumn(name = "driving_id", unique = true)
    private Driving drivingInfo;

    private double Time;
    private LocalDateTime start;
    private LocalDateTime finish;
    private String contactPerson;
    private String activity;
    private String internText;

    @Enumerated(EnumType.STRING)
    @Column(name = "costType")
    private CostType costType;


    @Enumerated(EnumType.STRING)
    @Column(name = "salary_supplement")
    private SalarySupplement salarySupplement;

    public TimeRegistration() {
    }

}
