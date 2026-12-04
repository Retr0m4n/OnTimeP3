package com.ontime_backend.Models;

import jakarta.persistence.*;

@Entity
public class Driving {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private double distanceKm;
    private String address1;
    private String address2;

    @OneToOne(mappedBy = "driving")
    private TimeRegistration timeRegistration;

    public Driving() {}


    //getter and setters
    public void setId(Long id) {
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public double getDistance_km() {
        return distanceKm;
    }

    public String getAddress1() {
        return address1;
    }

    public String getAddress2() {
        return address2;
    }

    public TimeRegistration getTimeRegistration() {
        return timeRegistration;
    }

    public void setAddress1(String address1) {
        this.address1 = address1;
    }

    public void setAddress2(String address2) {
        this.address2 = address2;
    }

    public void setDistanceKm(double distanceKm) {
        this.distanceKm = distanceKm;
    }

    public double getDistanceKm() {
        return distanceKm;
    }
}
