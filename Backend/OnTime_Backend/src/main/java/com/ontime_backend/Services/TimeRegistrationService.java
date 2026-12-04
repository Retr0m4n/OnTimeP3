package com.ontime_backend.Services;

import com.ontime_backend.Models.Client;
import com.ontime_backend.Models.Driving;
import com.ontime_backend.Models.Employee;
import com.ontime_backend.Models.TimeRegistration;
import com.ontime_backend.Records.ClientDTO;
import com.ontime_backend.Records.DrivingDTO;
import com.ontime_backend.Records.TimeRegistrationDTO;
import com.ontime_backend.Repositories.ClientRepository;
import com.ontime_backend.Repositories.EmployeeRepository;
import com.ontime_backend.Repositories.TimeRegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.List;


@Service
public class TimeRegistrationService {

    @Autowired
    private TimeRegistrationRepository registrationRepo;

    @Autowired
    private EmployeeRepository employeeRepo;

    @Autowired
    private ClientRepository clientRepo;


    public TimeRegistration createRegistration(TimeRegistration registration, Long employeeId) {

        Employee employee = employeeRepo.findById(employeeId).orElseThrow(() ->
                new RuntimeException("Employee not found"));

        registration.setEmployee(employee);

        // Find client, if one was selected
        if (registration.getClientInfo() != null) {

            long clientId = registration.getClientInfo().getClientID();

            Client client = clientRepo.findById(clientId)
                    .orElseThrow(() ->
                            new RuntimeException("Client not found"));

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
                        registration.getActivity(),
                        registration.getInternText(),
                        registration.getCostType(),
                        registration.getSalarySupplement(),

                        // Client
                        registration.getClientInfo() == null ? null :
                                new ClientDTO(
                                        registration.getClientInfo().getClientID(),
                                        registration.getClientInfo().getName(),
                                        registration.getClientInfo().getAddress(),
                                        registration.getClientInfo().getContactInformation()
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

}
