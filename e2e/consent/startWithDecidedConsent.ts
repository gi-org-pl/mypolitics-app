import { test } from "@playwright/test";

import {
  CONSENT_OPTIONAL_CATEGORIES,
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "../../src/constants/consent";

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
      });
    },
  });
};
