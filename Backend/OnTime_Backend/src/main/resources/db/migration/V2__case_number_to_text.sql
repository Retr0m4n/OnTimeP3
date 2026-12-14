ALTER TABLE time_registration
    ADD COLUMN IF NOT EXISTS case_number VARCHAR(255);

ALTER TABLE time_registration
    ALTER COLUMN case_number TYPE VARCHAR(255)
    USING case_number::text;