import { test } from "@playwright/test";

import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_STORAGE_KEY,
} from "../../src/constants/consent";
import { createDecidedConsent } from "./createDecidedConsent";

// Starts every scenario of the calling spec in a browser that has already
// answered the cookie question, refusing everything optional, so the dialog
// covers nothing the scenario clicks. Called at the top of a spec; the specs
// of the dialog itself leave it out and start from a clean browser.
export const startWithDecidedConsent = () => {
  test.use({
    storageState: async ({ baseURL }, use) => {
      await use({
        cookies: [],
        origins: [
          {
            origin: new URL(baseURL ?? "http://localhost").origin,
            localStorage: [
              {
                name: CONSENT_STORAGE_KEY,
                // The e2e build has a PostHog project (playwright.config.ts).
                value: createDecidedConsent([
                  ...CONSENT_OPTIONAL_CATEGORIES,
                  "posthog",
                ]),
              },
            ],
          },
        ],
      });
    },
  });
};
