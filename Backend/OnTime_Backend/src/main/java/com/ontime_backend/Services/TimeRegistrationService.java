package com.ontime_backend.Services;

import com.ontime_backend.Models.Client;
import com.ontime_backend.Models.Employee;
import com.ontime_backend.Models.TimeRegistration;
import com.ontime_backend.Repositories.ClientRepository;
import com.ontime_backend.Repositories.EmployeeRepository;
import com.ontime_backend.Repositories.TimeRegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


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

        return registrationRepo.save(registration);
    }

}
