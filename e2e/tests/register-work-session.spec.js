import { test, expect } from '@playwright/test'
import { BACKEND_URL } from './support/env.js'
import { query } from './support/db.js'

// Use case: "Register work session"
//   1. An employee exists and logs in            (POST /employee/register, POST /employee/login)
//   2. They fill in the "Create task" modal      (POST /time-registrations/addTimeregistration)
//   3. The session shows up in the calendar      (GET  /time-registrations/myRegistrations)
//   4. The rows really are in Postgres           (time_registration + driving, linked to employee + client)
//
// Registering an employee and creating a client have no UI in the app, so those
// two steps use the API, exactly like DataExampleRegistration does.

// Table/column names follow Spring Boot's default naming (TimeRegistration -> time_registration, contactPerson -> contact_person).
// The id columns are the exception: employeeID -> employeeid, clientID -> clientid (the join columns tr.employee_id/tr.client_id are named explicitly in the entity).
const WORK_SESSION_SQL = `
  SELECT
    to_char(tr.start,  'YYYY-MM-DD"T"HH24:MI:SS') AS start,
    to_char(tr.finish, 'YYYY-MM-DD"T"HH24:MI:SS') AS finish,
    tr.time,
    tr.contact_person,
    tr.cost_type,
    tr.salary_supplement,
    tr.activity,
    tr.intern_text,
    tr.extern_text,
    tr.reminder,
    tr.project_number,
    tr.case_number,
    e.username,
    c.clientid::int AS client_id,
    c.client_name,
    d.address1,
    d.address2,
    d.distance_km
  FROM time_registration tr
  JOIN employee e ON e.employeeid = tr.employee_id
  LEFT JOIN client c ON c.clientid = tr.client_id
  LEFT JOIN driving d ON d.id = tr.driving_id
  WHERE e.username = $1
`

test('employee registers a work session in the UI and it is stored in Postgres', async ({ page, request }) => {
  const unique = Date.now()

  const employee = {
    username: `e2e_user_${unique}`,
    email: `e2e_${unique}@example.com`,
    password: 'Test1234',
    department: 'IT',
  }
  const clientInput = {
    name: `E2E Client ${unique}`,
    address: 'Testvej 1, 2100 Copenhagen',
    contactInformation: '+45 12345678',
  }
  const session = {
    startTime: '09:00',
    endTime: '11:00',
    projectNumber: '24245',
    caseNumber: '09754', // sent as a number, so it is stored as 9754
    costType: 'FAK',
    reminder: '1 week',
    surchargeLabel: 'AOK 1-1/2', // salarySupplement AOK_1_1_5
    contactPerson: 'Anders Hansen',
    internText: 'Backend development',
    externText: 'Invoice text for the client',
    driving: { address1: 'Testvej 1', address2: 'Kundevej 20', distanceKm: '12.5' },
  }

  let client
  let date // yyyy-mm-dd, taken from the modal's own default (today)

  await test.step('Arrange: register an employee and create a client via the API', async () => {
    const registerResponse = await request.post(`${BACKEND_URL}/employee/register`, { data: employee })
    expect(registerResponse.ok()).toBeTruthy()

    const clientResponse = await request.post(`${BACKEND_URL}/clients/addClient`, { data: clientInput })
    expect(clientResponse.ok()).toBeTruthy()
    client = await clientResponse.json()
    expect(client.clientID).toBeGreaterThan(0)
  })

  await test.step('Log in through the login page', async () => {
    await page.goto('/')
    await page.getByLabel('Username').fill(employee.username)
    await page.getByLabel('Password').fill(employee.password)
    await page.getByRole('button', { name: 'Log ind' }).click()

    await expect(page.locator('.NavBar')).toBeVisible()
  })

  await test.step('Open the calendar and the "Create task" modal', async () => {
    await page.locator('.NavBar li.row', { hasText: 'Calendar' }).click()
    await expect(page.locator('.calendar')).toBeVisible()

    await page.locator('.modal-btn-open').click() // button text is "+ Create"
    await expect(page.locator('form.modal')).toBeVisible()
  })

  const modal = page.locator('form.modal')

  await test.step('Fill in the work session', async () => {
    await modal.locator('#client-select').selectOption({ value: String(client.clientID) })
    await modal.locator('select[name="projectNumber"]').selectOption(session.projectNumber)
    await modal.locator('select[name="caseNumber"]').selectOption(session.caseNumber)

    // The date field defaults to today, which is inside the week the calendar shows.
    date = await modal.locator('input[name="date"]').inputValue()
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)

    await modal.locator('#cost-type').selectOption(session.costType)
    await modal.locator('input[name="startTime"]').fill(session.startTime)
    await modal.locator('input[name="endTime"]').fill(session.endTime)
    await modal.locator('select[name="reminder"]').selectOption(session.reminder)
    await modal.getByLabel(session.surchargeLabel).check()

    await modal.locator('details.mileage-allowance summary').click()
    await modal.locator('#mileage-address-1').fill(session.driving.address1)
    await modal.locator('#mileage-address-2').fill(session.driving.address2)
    await modal.locator('#mileage-km').fill(session.driving.distanceKm)

    await modal.locator('#contact-person').fill(session.contactPerson)
    await modal.locator('textarea[name="externText"]').fill(session.externText)
    await modal.locator('textarea[name="internText"]').fill(session.internText)
  })

  await test.step('Submit and check the backend accepts it', async () => {
    const saved = page.waitForResponse(
      (response) =>
        response.url().endsWith('/time-registrations/addTimeregistration') &&
        response.request().method() === 'POST',
    )
    await modal.getByRole('button', { name: 'Submit' }).click()

    const response = await saved
    expect(response.status()).toBe(200)
    // Don't read response.text() here: Playwright can hang on the body while the modal closes.

    await expect(page.getByText('Task created')).toBeVisible()
    await expect(modal).toBeHidden()
  })

  await test.step('The work session appears in the calendar', async () => {
    // The calendar does not refresh by itself after a task is created, so leave the
    // page and come back to make it load the registrations again.
    await page.locator('.NavBar li.row', { hasText: 'Home' }).click()
    await page.locator('.NavBar li.row', { hasText: 'Calendar' }).click()
    await expect(page.locator('.calendar')).toBeVisible()

    const event = page.locator('.calendar-event', { hasText: 'Support' })
    await expect(event).toHaveCount(1)
    await expect(event).toContainText(session.startTime)
    await expect(event).toContainText(session.endTime)
  })

  await test.step('GET /myRegistrations returns the session for the logged-in employee', async () => {
    // page.request shares the browser's cookies, so this call carries the login session.
    const response = await page.request.get(`${BACKEND_URL}/time-registrations/myRegistrations`)
    expect(response.ok()).toBeTruthy()

    const registrations = await response.json()
    expect(registrations).toHaveLength(1)
    expect(registrations[0]).toMatchObject({
      start: `${date}T${session.startTime}:00`,
      finish: `${date}T${session.endTime}:00`,
      time: 2,
      activity: 'Support',
      internText: session.internText,
      costType: session.costType,
      salarySupplement: 'AOK_1_1_5',
      clientInfo: { clientID: client.clientID, name: clientInput.name },
      driving: {
        address1: session.driving.address1,
        address2: session.driving.address2,
        distanceKm: Number(session.driving.distanceKm),
      },
    })
  })

  await test.step('Postgres holds exactly one matching row', async () => {
    let rows = []
    await expect
      .poll(
        async () => {
          rows = await query(WORK_SESSION_SQL, [employee.username])
          return rows.length
        },
        { timeout: 10_000 },
      )
      .toBe(1)

    expect(rows[0]).toMatchObject({
      username: employee.username,
      start: `${date}T${session.startTime}:00`,
      finish: `${date}T${session.endTime}:00`,
      time: 2, // hours, calculated by the backend from start/finish
      contact_person: session.contactPerson,
      cost_type: session.costType,
      salary_supplement: 'AOK_1_1_5',
      activity: 'Support',
      intern_text: session.internText,
      extern_text: session.externText,
      reminder: session.reminder,
      project_number: Number(session.projectNumber),
      case_number: Number(session.caseNumber),
      client_id: client.clientID,
      client_name: clientInput.name,
      address1: session.driving.address1,
      address2: session.driving.address2,
      distance_km: Number(session.driving.distanceKm),
    })
  })
})
