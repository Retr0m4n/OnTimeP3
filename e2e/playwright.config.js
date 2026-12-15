import { defineConfig, devices } from '@playwright/test'
import { FRONTEND_URL } from './tests/support/env.js'

export default defineConfig({
  testDir: './tests',
  globalSetup: './tests/global-setup.js',
  globalTeardown: './tests/global-teardown.js',

  // One shared database, so keep it serial.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,

  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: FRONTEND_URL,
    // The calendar formats times with the browser locale; pin it so "09:00" is "09:00".
    locale: 'en-GB',
    timezoneId: 'Europe/Copenhagen',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      // Tall viewport: the "Create task" modal is taller than 720px and has no scroll.
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1200 } },
    },
  ],
})
