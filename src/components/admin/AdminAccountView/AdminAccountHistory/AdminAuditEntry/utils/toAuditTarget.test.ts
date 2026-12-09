import { describe, expect, it } from "vitest";

import type { AccountAuditAction, AccountAuditEntry } from "@/types/admin";

import { toAuditTarget } from "./toAuditTarget";

const entry = (
  action: AccountAuditAction | undefined,
  targetAccountId?: string,
): AccountAuditEntry => ({
  id: "e1",
  action,
  actorAccountId: "admin",
  targetAccountId,
  reason: "Powód.",
  createdAt: "2026-12-05T13:03:00.000Z",
});

describe("toAuditTarget()", () => {
  it.each<AccountAuditAction | undefined>([
    "SUSPENDED",
    "REINSTATED",
    "MFA_RESET",
    "OWNER_ASSIGNED",
    undefined,
  ])("names another account the step %s was about", (action) => {
    expect(toAuditTarget(entry(action, "other"), "admin")).toBe("other");
  });

  it.each<AccountAuditAction>([
    "SURVEY_PUBLISHED",
    "SURVEY_SENT_BACK_FOR_FIXES",
    "SURVEY_REJECTED",
    "SURVEY_REMOVED",
    "SURVEY_REPLACED_BY_NEWER_VERSION",
    "ROLES_CHANGED",
  ])("names nobody for %s", (action) => {
    expect(toAuditTarget(entry(action, "other"), "admin")).toBeUndefined();
  });

  describe("given an entry about the account of the view, or about nobody", () => {
    it("names nobody", () => {
      expect(toAuditTarget(entry("SUSPENDED", "a1"), "a1")).toBeUndefined();
      expect(toAuditTarget(entry("OWNER_ASSIGNED"), "a1")).toBeUndefined();
    });
  });
});
