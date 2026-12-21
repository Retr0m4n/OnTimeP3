package com.ontime_backend.subsystems.dataaccess.repository;

import com.ontime_backend.subsystems.timeregistration.model.TimeRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TimeRegistrationRepository extends JpaRepository<TimeRegistration,Long> {
    //Sql-query til at finde alle registeringer tilknyttet employeeID
    List<TimeRegistration> findByEmployee_EmployeeID(Long employeeId);

    //Sql-query til at:
    //findFirst – find kun den første registrering.
    //ByClientInfo_ClientID – hvor klientens ID matcher.
    //OrderByStartDesc – sorter efter starttidspunkt, nyeste først.
    Optional<TimeRegistration> findFirstByClientInfo_ClientIDOrderByStartDesc(Long clientId);
}
