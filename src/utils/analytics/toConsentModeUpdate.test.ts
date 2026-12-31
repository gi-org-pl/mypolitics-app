import { describe, expect, it } from "vitest";

import { toConsentModeUpdate } from "./toConsentModeUpdate";

describe("toConsentModeUpdate()", () => {
  describe("given analytics allowed and advertising refused", () => {
    it("grants analytics storage alone", () => {
      expect(toConsentModeUpdate({ analytics: true, ads: false })).toEqual({
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    });
  });

  describe("given advertising allowed and analytics refused", () => {
    it("grants the advertising signals, never ad personalisation", () => {
      expect(toConsentModeUpdate({ analytics: false, ads: true })).toEqual({
        analytics_storage: "denied",
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "denied",
      });
    });
  });
});
