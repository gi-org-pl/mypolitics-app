import { describe, expect, it } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { Account } from "@/types/auth";

import { canManageAccounts } from "./canManageAccounts";

const withRoles = (roles: Account["roles"]): Account => ({ ...ACCOUNT, roles });

describe("canManageAccounts()", () => {
  describe("given an admin", () => {
    it("may", () => {
      expect(canManageAccounts(withRoles(["CREATOR", "ADMIN"]))).toBe(true);
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("may not", () => {
      expect(canManageAccounts(withRoles(["CREATOR", "REVIEWER"]))).toBe(false);
    });
  });

  describe("given nobody signed in", () => {
    it("may not", () => {
      expect(canManageAccounts()).toBe(false);
    });
  });
});
