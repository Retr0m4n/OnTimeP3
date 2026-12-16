package com.ontime_backend.subsystems.timeregistration.service;

import com.ontime_backend.subsystems.timeregistration.enums.CostType;
import com.ontime_backend.subsystems.timeregistration.model.Client;
import com.ontime_backend.subsystems.timeregistration.model.Driving;
import com.ontime_backend.subsystems.authentication.model.Employee;
import com.ontime_backend.subsystems.timeregistration.model.TimeRegistration;
import com.ontime_backend.subsystems.timeregistration.dto.TimeRegistrationDTO;
import com.ontime_backend.subsystems.dataaccess.repository.ClientRepository;
import com.ontime_backend.subsystems.dataaccess.repository.EmployeeRepository;
import com.ontime_backend.subsystems.dataaccess.repository.TimeRegistrationRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TimeRegistrationServiceTest {

    @Mock
    private TimeRegistrationRepository registrationRepo;
    @Mock
    private EmployeeRepository employeeRepo;
    @Mock
    private ClientRepository clientRepo;

    @InjectMocks
    private TimeRegistrationService service;

    @Test
    void createRegistrationCalculatesHoursAndLinksEmployeeAndClient() {
        Employee employee = new Employee();
        Client client = new Client();
        client.setClientID(7);
        when(employeeRepo.findById(1L)).thenReturn(Optional.of(employee));
        when(clientRepo.findById(7L)).thenReturn(Optional.of(client));
        when(registrationRepo.save(any(TimeRegistration.class))).thenAnswer(inv -> inv.getArgument(0));

        Client clientRef = new Client();
        clientRef.setClientID(7);

        TimeRegistration saved = service.createRegistration(registration(clientRef, null), 1L);

        assertThat(saved.getTime()).isEqualTo(1.75);
        assertThat(saved.getEmployee()).isSameAs(employee);
        assertThat(saved.getClientInfo()).isSameAs(client);
    }

    @Test
    void createRegistrationFailsForUnknownEmployee() {
        when(employeeRepo.findById(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.createRegistration(registration(null, null), 1L))
                .hasMessage("Employee not found");
    }

    @Test
    void createRegistrationFailsForUnknownClient() {
        when(employeeRepo.findById(1L)).thenReturn(Optional.of(new Employee()));
        when(clientRepo.findById(7L)).thenReturn(Optional.empty());
        Client clientRef = new Client();
        clientRef.setClientID(7);

        assertThatThrownBy(() -> service.createRegistration(registration(clientRef, null), 1L))
                .hasMessage("Client not found");
    }

    @Test
    void getRegistrationsByEmployeeMapsToDtos() {
        Client client = new Client();
        client.setClientID(7);
        client.setName("Acme");
        Driving driving = new Driving();
        driving.setAddress1("A");
        driving.setAddress2("B");
        driving.setDistanceKm(12.5);
        TimeRegistration registration = registration(client, driving);
        registration.setTime(1.75);
        registration.setCostType(CostType.FAK);
        when(registrationRepo.findByEmployee_EmployeeID(1L)).thenReturn(List.of(registration));

        List<TimeRegistrationDTO> result = service.getRegistrationsByEmployee(1L);

        assertThat(result).hasSize(1);
        TimeRegistrationDTO dto = result.getFirst();
        assertThat(dto.time()).isEqualTo(1.75);
        assertThat(dto.costType()).isEqualTo(CostType.FAK);
        assertThat(dto.clientInfo().name()).isEqualTo("Acme");
        assertThat(dto.driving().distanceKm()).isEqualTo(12.5);
    }

    private TimeRegistration registration(Client client, Driving driving) {
        TimeRegistration registration = new TimeRegistration();
        registration.setStart(LocalDateTime.of(2026, 12, 7, 8, 0));
        registration.setFinish(LocalDateTime.of(2026, 12, 7, 9, 45));
        registration.setClientInfo(client);
        registration.setDriving(driving);
        return registration;
    }
}
