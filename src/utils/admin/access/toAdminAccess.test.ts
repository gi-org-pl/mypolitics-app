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

  describe("given an account with neither the admin nor the reviewer role", () => {
    it.each<[Account["roles"]]>([[[]], [["CREATOR"]]])(
      "is forbidden for %j",
      (roles) => {
        expect(toAdminAccess(withRoles(roles, "google"))).toEqual({
          status: "forbidden",
        });
      },
    );
  });

  describe("given a moderator signed in with a password", () => {
    it.each<[Account["roles"]]>([
      [["CREATOR", "ADMIN"]],
      [["CREATOR", "REVIEWER"]],
    ])("asks %j for Google", (roles) => {
      expect(toAdminAccess(withRoles(roles, "password"))).toEqual({
        status: "google-required",
      });
    });
  });

  describe("given a moderator signed in with Google", () => {
    it.each<[Account["roles"]]>([
      [["CREATOR", "ADMIN"]],
      [["CREATOR", "REVIEWER"]],
      [["REVIEWER", "ADMIN"]],
    ])("grants %j with the account", (roles) => {
      const account = withRoles(roles, "google");

      expect(toAdminAccess(account)).toEqual({ status: "granted", account });
    });
  });
});
