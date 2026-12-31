import { describe, expect, it } from "vitest";

import { CONSENT_PREFERENCES_LOAD_ERROR } from "../ConsentDialog.constants";
import { isConsentPreferencesLoadError } from "./isConsentPreferencesLoadError";

describe("isConsentPreferencesLoadError()", () => {
  it("tells a failed download of the preferences", () => {
    expect(
      isConsentPreferencesLoadError(new Error(CONSENT_PREFERENCES_LOAD_ERROR)),
    ).toBe(true);
  });

  it.each([
    ["an error inside the preferences", new Error("Cannot read properties")],
    ["what is not an error", "text"],
  ])("does not tell %s", (_, error) => {
    expect(isConsentPreferencesLoadError(error)).toBe(false);
  });
});
