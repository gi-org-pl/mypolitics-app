import { describe, expect, it } from "vitest";

import { readAccount } from "./readAccount";

const response = {
  id: "0b6f3c4e-2d1a-4c55-9a3e-6f1d2b7c8e90",
  email: "jan@example.com",
  name: "Jan",
  language: "en",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: false,
  mfaEnabled: true,
  signedInWith: "password",
  roles: ["CREATOR", "REVIEWER"],
};

describe("readAccount()", () => {
  describe("given an account with a confirmed address", () => {
    it("is the account, confirmed", () => {
      expect(readAccount(response)).toEqual({
        id: response.id,
        email: "jan@example.com",
        name: "Jan",
        language: "en",
        emailVerified: true,
        signedInWith: "password",
        termsUpToDate: false,
        mfaEnabled: true,
        roles: ["CREATOR", "REVIEWER"],
      });
    });
  });

  describe("given an account whose address is not confirmed", () => {
    it("is not confirmed", () => {
      expect(readAccount({ ...response, emailVerifiedAt: null })).toMatchObject(
        { emailVerified: false },
      );
    });
  });

  describe("given the date the terms were accepted", () => {
    it("keeps it", () => {
      expect(
        readAccount({ ...response, termsAcceptedAt: "2026-10-01T12:00:00Z" }),
      ).toMatchObject({ termsAcceptedAt: "2026-10-01T12:00:00Z" });
    });

    it.each([null, "", 7])("leaves out %j", (termsAcceptedAt) => {
      expect(readAccount({ ...response, termsAcceptedAt })).not.toHaveProperty(
        "termsAcceptedAt",
      );
    });
  });

  describe("given an answer that cannot be read", () => {
    it.each([undefined, "", { id: "x" }])("is undefined for %j", (data) => {
      expect(readAccount(data)).toBeUndefined();
    });
  });
});
