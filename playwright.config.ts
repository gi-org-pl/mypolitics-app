import { defineConfig, devices } from "@playwright/test";
import { E2E_GTM_ID } from "./e2e/consent/mockAnalytics";
import {
  ANSWER_COUNTS_ADDRESS,
  RESULT_LINK_ADDRESS,
} from "./e2e/survey/mockSurveyApi";
import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "./src/constants/consent";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/* `vite preview` serves the built app on this port by default. */
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./e2e",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporters to use. See https://playwright.dev/docs/test-reporters
     The HTML report is written but never served, so the command always ends. */
  reporter: [["list"], ["html", { open: "never" }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: BASE_URL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",

    /* Every scenario starts with cookies already decided (everything
       refused), so the cookie dialog covers nothing it clicks. The scenarios of the
       banner itself start from a clean browser. */
    storageState: {
      cookies: [],
      origins: [
        {
          origin: BASE_URL,
          localStorage: [
            {
              name: CONSENT_STORAGE_KEY,
              value: JSON.stringify({
                version: CONSENT_POLICY_VERSION,
                decidedAt: new Date().toISOString(),
                categories: Object.fromEntries(
                  CONSENT_OPTIONAL_CATEGORIES.map((category) => [
                    category,
                    false,
                  ]),
                ),
              }),
            },
          ],
        },
      ],
    },
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Build the app and serve the build before starting the tests */
  webServer: {
    command: `yarn build && yarn preview --port ${PORT} --strictPort`,
    /* The e-mail phase of the questionnaire exists only in a build that has
       the address of its endpoint, and the stats chart checkpoint only in one
       that has the address of the answer counts; Vite fixes both when the app
       is built. The addresses are under the reserved `.test` domain: nothing
       answers there, and the tests stand in for them. */
    env: {
      VITE_RESULTS_EMAIL_URL: RESULT_LINK_ADDRESS,
      VITE_ANSWER_COUNTS_URL: ANSWER_COUNTS_ADDRESS,
      VITE_GTM_ID: E2E_GTM_ID,
    },
    url: BASE_URL,
    /* Locally, a preview that already answers on the port is reused: make sure
       it serves this build. CI always builds and serves its own. */
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
