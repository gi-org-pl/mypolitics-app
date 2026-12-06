import { describe, expect, it } from "vitest";

import { accountResponseSchema, mfaRequiredResponseSchema } from "./account";

const response = {
  id: "0b6f3c4e-2d1a-4c55-9a3e-6f1d2b7c8e90",
  email: "jan@example.com",
  name: "Jan",
  language: "pl",
  status: "ACTIVE",
  termsVersion: "2026-10-01",
  termsAcceptedAt: "2026-10-01",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: true,
  mfaEnabled: false,
  signedInWith: "google",
  createdAt: "2026-10-01",
  roles: ["CREATOR"],
};

describe("accountResponseSchema", () => {
  describe("given the answer of the API", () => {
    it("keeps what the app reads", () => {
      expect(accountResponseSchema.parse(response)).toEqual({
        id: response.id,
        email: "jan@example.com",
        name: "Jan",
        language: "pl",
        emailVerifiedAt: "2026-10-01",
        signedInWith: "google",
        termsUpToDate: true,
        termsAcceptedAt: "2026-10-01",
        mfaEnabled: false,
        roles: ["CREATOR"],
      });
    });
  });

  describe("given values of enumerations the app does not know", () => {
    it("falls back to Polish, the password and the known roles", () => {
      const parsed = accountResponseSchema.parse({
        ...response,
        language: "de",
        signedInWith: "apple",
        roles: ["CREATOR", "OWNER", 7, "ADMIN"],
      });

      expect(parsed).toMatchObject({
        language: "pl",
        signedInWith: "password",
        roles: ["CREATOR", "ADMIN"],
      });
    });
  });

  describe("given an answer without an identifier", () => {
    it("fails", () => {
      expect(
        accountResponseSchema.safeParse({ ...response, id: "" }).success,
      ).toBe(false);
    });
  });

  describe("given an answer without the flags", () => {
    it("fails", () => {
      const { termsUpToDate: _terms, ...withoutTerms } = response;

      expect(accountResponseSchema.safeParse(withoutTerms).success).toBe(false);
    });
  });
});

describe("mfaRequiredResponseSchema", () => {
  describe("given a challenge", () => {
    it("reads it", () => {
      expect(
        mfaRequiredResponseSchema.parse({ mfaRequired: true, challenge: "c1" }),
      ).toEqual({ mfaRequired: true, challenge: "c1" });
    });
  });

  describe("given an empty challenge", () => {
    it("fails", () => {
      expect(
        mfaRequiredResponseSchema.safeParse({
          mfaRequired: true,
          challenge: "",
        }).success,
      ).toBe(false);
    });
  });
});
