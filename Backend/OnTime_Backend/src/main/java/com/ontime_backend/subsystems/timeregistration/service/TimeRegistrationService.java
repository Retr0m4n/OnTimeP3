package com.ontime_backend.subsystems.timeregistration.service;

import com.ontime_backend.subsystems.timeregistration.model.Client;
import com.ontime_backend.subsystems.timeregistration.model.Driving;
import com.ontime_backend.subsystems.authentication.model.Employee;
import com.ontime_backend.subsystems.authentication.service.EmployeeLookup;
import com.ontime_backend.subsystems.timeregistration.model.TimeRegistration;
import com.ontime_backend.subsystems.timeregistration.dto.ClientDTO;
import com.ontime_backend.subsystems.timeregistration.dto.DrivingDTO;
import com.ontime_backend.subsystems.timeregistration.dto.TimeRegistrationDTO;
import com.ontime_backend.subsystems.dataaccess.repository.ClientRepository;
import com.ontime_backend.subsystems.dataaccess.repository.TimeRegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.util.List;


@Service
public class TimeRegistrationService {

    @Autowired
    private TimeRegistrationRepository registrationRepo;

    //interface mellem authentication og timeregistration
    private EmployeeLookup employeeLookup;

    @Autowired
    private ClientRepository clientRepo;

    @Autowired
    public TimeRegistrationService(EmployeeLookup employeeLookup) {
        this.employeeLookup = employeeLookup;
    }


    public TimeRegistration createRegistration(TimeRegistration registration, Long employeeId) {

        Employee employee = employeeLookup.findEmployeeById(employeeId).orElseThrow(() ->
                new RuntimeException("Employee not found"));

        registration.setEmployee(employee);

        // Find client, if one was selected
        if (registration.getClientInfo() != null) {

            long clientId = registration.getClientInfo().getClientID();

            Client client = clientRepo.findById(clientId)
                    .orElseThrow(() ->
                            new RuntimeException("Client not found"));

            if (registration.getClientInfo().getReminder() != null) {
                client.setReminder(registration.getClientInfo().getReminder());
                clientRepo.save(client);
            }

            registration.setClientInfo(client);

        } else {
            registration.setClientInfo(null);
        }


        // Handle driving, if one was provided
        if (registration.getDriving() != null) {

            Driving driving = registration.getDriving();

            registration.setDriving(driving);

        } else {
            registration.setDriving(null);
        }


        //beregning af time ud fra start og slut
        long minutes = Duration.between(
                registration.getStart(),
                registration.getFinish()
        ).toMinutes();

        double hours = minutes / 60.0;

        registration.setTime(hours);

        return registrationRepo.save(registration);
    }

    public List<TimeRegistrationDTO> getRegistrationsByEmployee(Long employeeId) {

        return registrationRepo.findByEmployee_EmployeeID(employeeId)
                .stream()
                .map(registration -> new TimeRegistrationDTO(
                        registration.getCaseID(),
                        registration.getStart(),
                        registration.getFinish(),
                        registration.getTime(),
                        registration.getInternText(),
                        registration.getExternText(),
                        registration.getContactPerson(),
                        registration.getProjectNumber(),
                        registration.getCaseName(),
                        registration.getCostType(),
                        registration.getSalarySupplement(),

                        // Client
                        registration.getClientInfo() == null ? null :
                                new ClientDTO(
                                        registration.getClientInfo().getClientID(),
                                        registration.getClientInfo().getName(),
                                        registration.getClientInfo().getAddress(),
                                        registration.getClientInfo().getContactInformation(),
                                        registration.getClientInfo().getReminder()
                                ),

                        // Driving: if null = returns null else new DrivinDTO
                        registration.getDriving() == null ? null :
                                new DrivingDTO(
                                        registration.getDriving().getId(),
                                        registration.getDriving().getAddress1(),
                                        registration.getDriving().getAddress2(),
                                        registration.getDriving().getDistanceKm()
                                )
                ))
                .toList();
    }

    public TimeRegistration updateRegistration(Long registrationId, TimeRegistration updated, Long employeeId) {

        // Find den eksisterende tidsregistrering
        TimeRegistration existing = registrationRepo.findById(registrationId)
                .orElseThrow(() -> new RuntimeException("Registration not found"));

        // Kontrollér at tidsregistreringen tilhører den indloggede medarbejder
        if (existing.getEmployee().getEmployeeID() != employeeId) {
            throw new RuntimeException("You cannot edit this registration");
        }

        // Opdatér almindelige felter
        existing.setStart(updated.getStart());
        existing.setFinish(updated.getFinish());
        existing.setCostType(updated.getCostType());
        existing.setSalarySupplement(updated.getSalarySupplement());
        existing.setInternText(updated.getInternText());
        existing.setExternText(updated.getExternText());
        existing.setContactPerson(updated.getContactPerson());
        existing.setProjectNumber(updated.getProjectNumber());
        existing.setCaseName(updated.getCaseName());

        // Beregn tiden igen ud fra start og finish
        if (updated.getStart() == null || updated.getFinish() == null) {
            throw new RuntimeException("Start and finish are required");
        }

        existing.setTime(
                Duration.between(updated.getStart(), updated.getFinish())
                        .toSeconds() / 3600.0
        );

        // Opdatér klienten
        if (updated.getClientInfo() != null) {
            Long clientId = updated.getClientInfo().getClientID();

            Client client = clientRepo.findById(clientId)
                    .orElseThrow(() -> new RuntimeException("Client not found"));

            if (updated.getClientInfo().getReminder() != null) {
                client.setReminder(updated.getClientInfo().getReminder());
                clientRepo.save(client);
            }

            existing.setClientInfo(client);
        } else {
            existing.setClientInfo(null);
        }

        // Opdatér kørselsoplysningerne
        if (updated.getDriving() != null) {

            Driving driving = existing.getDriving();

            // Opret Driving, hvis registreringen ikke allerede har en
            if (driving == null) {
                driving = new Driving();
            }

            driving.setAddress1(updated.getDriving().getAddress1());
            driving.setAddress2(updated.getDriving().getAddress2());
            driving.setDistanceKm(updated.getDriving().getDistanceKm());

            existing.setDriving(driving);

        } else {
            // Fjern Driving, hvis brugeren har fjernet kørselsoplysningerne
            existing.setDriving(null);
        }

        // Gem den opdaterede tidsregistrering
        return registrationRepo.save(existing);
    }

    public void deleteRegistration(Long caseId, Long employeeId) {

        // Find registreringen
        TimeRegistration registration = registrationRepo.findById(caseId)
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND,
                                "Registration not found"));

        // Kontrollér at registreringen tilhører medarbejderen
        if (registration.getEmployee().getEmployeeID() != employeeId) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "You cannot delete this registration");
        }

        // Slet registreringen
        registrationRepo.delete(registration);
    }

}
