package com.ontime_backend.subsystems.authentication.service;

import com.ontime_backend.subsystems.authentication.model.Employee;
import com.ontime_backend.subsystems.dataaccess.repository.EmployeeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository repo;

    @InjectMocks
    private EmployeeService service;

    @Test
    void registerHashesPassword() {
        when(repo.save(any(Employee.class))).thenAnswer(inv -> {
            Employee toSave = inv.getArgument(0);
            assertThat(new BCryptPasswordEncoder().matches("secret", toSave.getPassword())).isTrue();
            return toSave;
        });
        Employee employee = new Employee();
        employee.setPassword("secret");

        Employee saved = service.register(employee);

        verify(repo).save(any(Employee.class));
        assertThat(saved.getPassword()).isNotEqualTo("secret").startsWith("$2");
    }

    @Test
    void loginSucceedsWithCorrectPassword() {
        Employee stored = registered("anna", "secret");
        when(repo.findByUsername("anna")).thenReturn(Optional.of(stored));

        assertThat(service.login("anna", "secret")).contains(stored);
    }

    @Test
    void loginFailsWithWrongPassword() {
        Employee stored = registered("anna", "secret");
        when(repo.findByUsername("anna")).thenReturn(Optional.of(stored));

        assertThat(service.login("anna", "wrong")).isEmpty();
    }

    @Test
    void loginFailsForUnknownUser() {
        when(repo.findByUsername("nobody")).thenReturn(Optional.empty());

        assertThat(service.login("nobody", "secret")).isEmpty();
    }

    private Employee registered(String username, String password) {
        when(repo.save(any(Employee.class))).thenAnswer(inv -> inv.getArgument(0));
        Employee employee = new Employee();
        employee.setUsername(username);
        employee.setPassword(password);
        return service.register(employee);
    }
}
