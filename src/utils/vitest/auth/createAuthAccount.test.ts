import { describe, expect, it } from "vitest";

import { createAuthAccount } from "./createAuthAccount";

describe("createAuthAccount()", () => {
  describe("given nothing", () => {
    it("is the Google account of Ala Nowak, a creator", () => {
      expect(createAuthAccount()).toEqual({
        id: "account-1",
        email: "ala.nowak@example.com",
        name: "Ala Nowak",
        language: "pl",
        emailVerified: true,
        signedInWith: "google",
        termsUpToDate: true,
        mfaEnabled: false,
        roles: ["CREATOR"],
      });
    });
  });

  describe("given overrides", () => {
    it("takes them over the defaults", () => {
      expect(
        createAuthAccount({ signedInWith: "password", name: "Ola" }),
      ).toMatchObject({
        signedInWith: "password",
        name: "Ola",
        id: "account-1",
      });
    });
  });
});
