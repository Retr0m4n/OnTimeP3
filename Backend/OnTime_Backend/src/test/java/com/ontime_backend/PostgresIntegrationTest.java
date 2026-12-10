package com.ontime_backend;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.postgresql.PostgreSQLContainer;

/**
 * Base class for integration tests against a real PostgreSQL running in Docker (pinned to the production version, 18.6).
 * Flyway applies the migrations to the container on startup, and Hibernate validates
 * the entities against the resulting schema, so every subclass also checks the migrations.
 * Requires Docker to be running locally (GitHub's ubuntu runners already have it).
 */
@SpringBootTest
@Testcontainers
public abstract class PostgresIntegrationTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18.6");
}
