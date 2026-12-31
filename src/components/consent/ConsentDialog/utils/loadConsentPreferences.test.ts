import { afterEach, describe, expect, it, vi } from "vitest";

import { isConsentPreferencesLoadError } from "./isConsentPreferencesLoadError";
import { loadConsentPreferences } from "./loadConsentPreferences";

const PREFERENCES = "../ConsentPreferences/ConsentPreferences";

describe("loadConsentPreferences()", () => {
  afterEach(() => {
    vi.doUnmock(PREFERENCES);
    vi.resetModules();
  });

  it("gives the preferences as lazy() takes them", async () => {
    const preferences = () => null;
    vi.doMock(PREFERENCES, () => ({ ConsentPreferences: preferences }));

    expect((await loadConsentPreferences()).default).toBe(preferences);
  });

  it("marks a failed download", async () => {
    vi.doMock(PREFERENCES, () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    });

    const error = await loadConsentPreferences().catch((cause) => cause);

    expect(isConsentPreferencesLoadError(error)).toBe(true);
    expect(error.cause).toBeInstanceOf(Error);
  });
});
