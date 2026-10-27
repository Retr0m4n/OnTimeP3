package com.ontime_backend.Models;

import jakarta.persistence.Entity;

@Entity
public class Support extends TimeRegistration{

    private static final int taskCode = 1000;


    public Support() {
        // No need to provide a task code
    }

    public int getTaskCode() {
        return taskCode;
    }
}
