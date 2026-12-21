ALTER TABLE time_registration
    ADD COLUMN IF NOT EXISTS reminder_date DATE;

DO $$
DECLARE
    existing_type TEXT;
BEGIN
    SELECT data_type
    INTO existing_type
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'time_registration'
      AND column_name = 'reminder';

    IF existing_type IS NOT NULL AND existing_type <> 'date' THEN
        UPDATE time_registration
        SET reminder_date = CASE
            WHEN reminder = '1 week' THEN start::date + 7
            WHEN reminder = '2 weeks' THEN start::date + 14
            WHEN reminder = '3 weeks' THEN start::date + 21
            WHEN reminder ~ '^\d{4}-\d{2}-\d{2}$' THEN reminder::date
            ELSE NULL
        END;

        ALTER TABLE time_registration DROP COLUMN reminder;
    END IF;
END $$;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = current_schema()
          AND table_name = 'time_registration'
          AND column_name = 'reminder'
    ) THEN
        ALTER TABLE time_registration RENAME COLUMN reminder_date TO reminder;
    ELSE
        ALTER TABLE time_registration DROP COLUMN reminder_date;
    END IF;
END $$;