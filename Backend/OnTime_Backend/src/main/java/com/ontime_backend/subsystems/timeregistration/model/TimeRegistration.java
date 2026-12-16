package com.ontime_backend.subsystems.timeregistration.model;


import com.ontime_backend.subsystems.timeregistration.enums.CostType;
import com.ontime_backend.subsystems.timeregistration.enums.SalarySupplement;
import com.ontime_backend.subsystems.authentication.model.Employee;
import com.fasterxml.jackson.annotation.JsonProperty;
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

    @Enumerated(EnumType.STRING)
    private SalarySupplement salarySupplement;

    private String internText;
    private String externText;
    private int projectNumber;
    @Column(name = "case_name")
    @JsonProperty("case")
    private String caseName;

    @ManyToOne
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;


    @ManyToOne
    @JoinColumn(name = "client_id", nullable = true)
    private Client clientInfo;


    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "driving_id", unique = true)
    private Driving driving;

    public Client getClientInfo() {
        return clientInfo;
    }

    public void setClientInfo(Client clientInfo) {
        this.clientInfo = clientInfo;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    public Long getCaseID() {
        return caseID;
    }

    public Double getTime() {
        return time;
    }

    public void setTime(Double time) {
        this.time = time;
    }

    public LocalDateTime getStart() {
        return start;
    }

    public void setStart(LocalDateTime start) {
        this.start = start;
    }

    public LocalDateTime getFinish() {
        return finish;
    }

    public void setFinish(LocalDateTime finish) {
        this.finish = finish;
    }

    public String getContactPerson() {
        return contactPerson;
    }

    public void setContactPerson(String contactPerson) {
        this.contactPerson = contactPerson;
    }

    public CostType getCostType() {
        return costType;
    }

    public void setCostType(CostType costType) {
        this.costType = costType;
    }

    public SalarySupplement getSalarySupplement() {
        return salarySupplement;
    }

    public void setSalarySupplement(SalarySupplement salarySupplement) {
        this.salarySupplement = salarySupplement;
    }

    public String getInternText() {
        return internText;
    }

    public void setInternText(String internText) {
        this.internText = internText;
    }

    public Employee getEmployee() {
        return employee;
    }

    public void setDriving(Driving driving) {
        this.driving = driving;
    }

    public Driving getDriving() {
        return driving;
    }

    public void setExternText(String externText) {
        this.externText = externText;
    }

    public String getExternText() {
        return externText;
    }

    public void setProjectNumber(int projectNumber) {
        this.projectNumber = projectNumber;
    }

    public int getProjectNumber() {
        return projectNumber;
    }

    public void setCaseName(String caseName) {
        this.caseName = caseName;
    }

    public String getCaseName() {
        return caseName;
    }
}
