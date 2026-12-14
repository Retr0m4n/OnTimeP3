ALTER TABLE time_registration
    DROP CONSTRAINT IF EXISTS time_registration_cost_type_check;

ALTER TABLE time_registration
    ADD CONSTRAINT time_registration_cost_type_check
    CHECK (cost_type IN ('FAK', 'INT', 'UB', 'VAGT'));