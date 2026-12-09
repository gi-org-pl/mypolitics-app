import { describe, expect, it } from "vitest";

import type { AccountAuditEntry } from "@/types/admin";

import { toAccountSuspension } from "./toAccountSuspension";

const entry = (fields: Partial<AccountAuditEntry>): AccountAuditEntry => ({
  id: "e",
  action: "SUSPENDED",
  actorAccountId: "admin",
  targetAccountId: "account",
  reason: "Powód.",
  createdAt: "2026-12-05T13:03:00.000Z",
  ...fields,
});

describe("toAccountSuspension()", () => {
  describe("given two suspensions of the account, newest first", () => {
    it("is the newest one", () => {
      expect(
        toAccountSuspension(
          [
            entry({ action: "REINSTATED", reason: "Wyjaśnione." }),
            entry({ reason: "Spam.", createdAt: "2026-12-04T10:00:00.000Z" }),
            entry({ reason: "Stary.", createdAt: "2026-01-01T10:00:00.000Z" }),
          ],
          "account",
        ),
      ).toEqual({ reason: "Spam.", createdAt: "2026-12-04T10:00:00.000Z" });
    });
  });

  describe("given only a suspension the account did to another one", () => {
    it("is none", () => {
      expect(
        toAccountSuspension(
          [entry({ actorAccountId: "account", targetAccountId: "other" })],
          "account",
        ),
      ).toBeUndefined();
    });
  });

  describe("given no entries", () => {
    it("is none", () => {
      expect(toAccountSuspension([], "account")).toBeUndefined();
    });
  });
});
