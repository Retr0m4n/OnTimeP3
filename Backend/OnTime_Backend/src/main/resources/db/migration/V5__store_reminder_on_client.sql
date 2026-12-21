ALTER TABLE client
    ADD COLUMN IF NOT EXISTS reminder DATE;

UPDATE client c
SET reminder = latest_registration.reminder
FROM (
    SELECT DISTINCT ON (client_id)
        client_id,
        reminder
    FROM time_registration
    WHERE client_id IS NOT NULL
      AND reminder IS NOT NULL
    ORDER BY client_id, start DESC
) latest_registration
WHERE c.clientid = latest_registration.client_id
  AND c.reminder IS NULL;