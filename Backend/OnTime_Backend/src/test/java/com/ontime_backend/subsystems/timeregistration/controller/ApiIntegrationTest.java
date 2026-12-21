package com.ontime_backend.subsystems.timeregistration.controller;

import com.ontime_backend.PostgresIntegrationTest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * End-to-end tests of the REST API against the real (Testcontainers) database.
 */
@AutoConfigureMockMvc
class ApiIntegrationTest extends PostgresIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void clientCanBeCreatedAndFetched() throws Exception {
        MvcResult created = mvc.perform(post("/clients/addClient")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "Acme A/S", "address": "Hovedgaden 1", "contactInformation": "acme@example.com"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Acme A/S"))
                .andReturn();

        long id = Long.parseLong(created.getResponse().getContentAsString()
                .replaceAll(".*\"clientID\":(\\d+).*", "$1"));

        mvc.perform(get("/clients/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.address").value("Hovedgaden 1"));

        mvc.perform(get("/clients/getAllInfo"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].name", hasItem("Acme A/S")));
    }

    @Test
    void unknownClientReturns404() throws Exception {
        mvc.perform(get("/clients/{id}", 999_999))
                .andExpect(status().isNotFound());
    }

    @Test
    void loginWithWrongPasswordIsRejected() throws Exception {
        register("wrongpw-user", "correct");

        mvc.perform(post("/employee/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"username": "wrongpw-user", "password": "incorrect"}
                                """))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void timeRegistrationsRequireLogin() throws Exception {
        mvc.perform(get("/time-registrations/myRegistrations"))
                .andExpect(status().isUnauthorized());

        mvc.perform(post("/time-registrations/addTimeregistration")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void loggedInEmployeeCanRegisterTimeWithDriving() throws Exception {
        register("timer-user", "secret");
        MockHttpSession session = login("timer-user", "secret");

        mvc.perform(post("/time-registrations/addTimeregistration")
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "start": "2026-12-07T08:00:00",
                                  "finish": "2026-12-07T10:30:00",
                                  "activity": "Service visit",
                                  "costType": "FAK",
                                  "salarySupplement": "NORMAL_PRICE",
                                  "driving": {"address1": "A-vej 1", "address2": "B-vej 2", "distanceKm": 12.5}
                                }
                                """))
                .andExpect(status().isOk());

        mvc.perform(get("/time-registrations/myRegistrations").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].time").value(2.5))
                .andExpect(jsonPath("$[0].activity").value("Service visit"))
                .andExpect(jsonPath("$[0].driving.distanceKm").value(12.5))
                .andExpect(jsonPath("$[0].clientInfo").doesNotExist());
    }

    private void register(String username, String password) throws Exception {
        mvc.perform(post("/employee/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"username": "%s", "password": "%s", "email": "%s@example.com", "department": "Test"}
                                """.formatted(username, password, username)))
                .andExpect(status().isOk());
    }

    private MockHttpSession login(String username, String password) throws Exception {
        MockHttpSession session = new MockHttpSession();
        mvc.perform(post("/employee/login")
                        .session(session)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"username": "%s", "password": "%s"}
                                """.formatted(username, password)))
                .andExpect(status().isOk());
        return session;
    }
}
