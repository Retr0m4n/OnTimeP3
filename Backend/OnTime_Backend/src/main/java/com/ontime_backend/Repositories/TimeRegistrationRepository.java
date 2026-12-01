package com.ontime_backend.Repositories;

import com.ontime_backend.Models.TimeRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimeRegistrationRepository extends JpaRepository<TimeRegistration,Long> {

}
