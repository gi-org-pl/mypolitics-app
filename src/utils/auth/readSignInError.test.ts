import { describe, expect, it } from "vitest";

import { readSignInError } from "./readSignInError";

describe("readSignInError()", () => {
  describe("given a code of the API", () => {
    it.each([
      ["google_cancelled", { kind: "cancelled", provider: "google" }],
      ["google_state", { kind: "provider-failed", provider: "google" }],
      ["google_failed", { kind: "provider-failed", provider: "google" }],
      ["google_groups", { kind: "provider-failed", provider: "google" }],
      ["google_unverified", { kind: "address-unverified", provider: "google" }],
      [
        "google_unsupported_email",
        { kind: "address-unverified", provider: "google" },
      ],
      [
        "google_account_mismatch",
        { kind: "account-mismatch", provider: "google" },
      ],
      ["account_suspended", { kind: "suspended" }],
      ["mfa_enabled", { kind: "mfa-enabled", provider: "google" }],
    ])("reads %s", (code, error) => {
      expect(readSignInError(`#error=${code}`)).toEqual(error);
    });
  });

  describe("given a code the app does not know", () => {
    it("is a failure of Google", () => {
      expect(readSignInError("#error=google_new_thing")).toEqual({
        kind: "provider-failed",
        provider: "google",
      });
    });
  });

  describe("given no error", () => {
    it.each(["", "#", "#top", "#error="])("is undefined for %j", (hash) => {
      expect(readSignInError(hash)).toBeUndefined();
    });
  });
});
