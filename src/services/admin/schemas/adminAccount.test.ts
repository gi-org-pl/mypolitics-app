import { describe, expect, it } from "vitest";

import { adminAccountPageSchema, adminAccountSchema } from "./adminAccount";

// A fictional account.
const account = {
  id: "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

describe("adminAccountSchema", () => {
  describe("given an account of the API", () => {
    it("reads it as sent", () => {
      expect(adminAccountSchema.parse(account)).toEqual(account);
    });
  });

  describe("given no name and a role the app does not know", () => {
    it("reads no name and leaves the role out", () => {
      expect(
        adminAccountSchema.parse({
          ...account,
          name: null,
          roles: ["CREATOR", "MODERATOR"],
        }),
      ).toEqual({ ...account, name: undefined, roles: ["CREATOR"] });
    });
  });
});

describe("adminAccountPageSchema", () => {
  describe("given a page of accounts", () => {
    it("reads the accounts and the paging", () => {
      expect(
        adminAccountPageSchema.parse({
          data: [account],
          meta: { page: 2, pageSize: 20, totalCount: 21, totalPages: 2 },
        }),
      ).toEqual({
        accounts: [account],
        page: 2,
        pageSize: 20,
        totalCount: 21,
        totalPages: 2,
      });
    });
  });

  describe("given an answer without paging", () => {
    it("fails", () => {
      expect(adminAccountPageSchema.safeParse({ data: [] }).success).toBe(
        false,
      );
    });
  });
});
