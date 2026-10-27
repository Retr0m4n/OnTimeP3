package com.ontime_backend.Models;

import jakarta.persistence.*;

import java.util.List;


@Entity
@Table(name = "employee")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long employeeID;

    private String username;
    private String email;
    private String password;
    private String department;

    public Employee(String username, String email, String password, String department) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.department = department;
    }

    @OneToMany(mappedBy = "employee")
    private List<TimeRegistration> activeReg;

    public Employee() {

    }
}
