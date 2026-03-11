import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Where all tests are located
  testDir: './tests',

  // Global timeout for each test
  timeout: 30 * 1000,

  // Expect assertion timeout
  expect: {
    timeout: 5000
  },

  // Run tests in parallel
  fullyParallel: false,

  // Fail build on CI if test.only is left accidentally
  forbidOnly: !!process.env.CI,

  // Retry only on CI
  retries: process.env.CI ? 1 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 2 : undefined,

  // Global test settings
  use: {
    // We don't need browsers for API testing
    headless: true,

    // Common headers for all API calls
    extraHTTPHeaders: {
      'Content-Type': 'application/json'
    },

    // Trace only on failure (useful for debugging API calls)
    trace: 'retain-on-failure'
  },

  // Test reports
  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ]
});
