import { describe, expect, it } from "vitest";

import {
  readSignInCode,
  readSignInError,
  TERMS_REQUIRED_CODE,
} from "./readSignInError";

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
    it.each(["google_new_thing", "constructor"])(
      "is a failure of Google for %s",
      (code) => {
        expect(readSignInError(`#error=${code}`)).toEqual({
          kind: "provider-failed",
          provider: "google",
        });
      },
    );
  });

  describe("given the code that asks for the declarations", () => {
    it("is no error: the step asks for them", () => {
      expect(readSignInError("#error=terms_required")).toBeUndefined();
      expect(readSignInCode("#error=terms_required")).toBe(TERMS_REQUIRED_CODE);
    });
  });

  describe("given no error", () => {
    it.each(["", "#", "#top", "#error="])("is undefined for %j", (hash) => {
      expect(readSignInError(hash)).toBeUndefined();
    });
  });
});
