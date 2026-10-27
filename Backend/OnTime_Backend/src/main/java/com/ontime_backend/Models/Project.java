package com.ontime_backend.Models;

import jakarta.persistence.Entity;

@Entity
public class Project extends TimeRegistration{

    private int taskCode;

    protected Project() {

    }

    public Project(int taskCode) {
        this.taskCode = taskCode;
    }

    public int getTaskCode() {
        return taskCode;
    }

}
