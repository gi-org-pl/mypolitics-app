import { describe, expect, it } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { Account } from "@/types/auth";

import { toAdminAccess } from "./toAdminAccess";

const withRoles = (
  roles: Account["roles"],
  signedInWith: Account["signedInWith"],
): Account => ({ ...ACCOUNT, roles, signedInWith });

describe("toAdminAccess()", () => {
  describe("given no session", () => {
    it("is signed out", () => {
      expect(toAdminAccess(null)).toEqual({ status: "signed-out" });
    });
  });

  describe("given an account without the admin role", () => {
    it.each<[Account["roles"]]>([
      [["CREATOR"]],
      [["CREATOR", "REVIEWER"]],
    ])("is forbidden for %j", (roles) => {
      expect(toAdminAccess(withRoles(roles, "google"))).toEqual({
        status: "forbidden",
      });
    });
  });

  describe("given an admin signed in with a password", () => {
    it("asks for Google", () => {
      expect(
        toAdminAccess(withRoles(["CREATOR", "ADMIN"], "password")),
      ).toEqual({ status: "google-required" });
    });
  });

  describe("given an admin signed in with Google", () => {
    it("is granted with the account", () => {
      const account = withRoles(["CREATOR", "ADMIN"], "google");

      expect(toAdminAccess(account)).toEqual({ status: "granted", account });
    });
  });
});
