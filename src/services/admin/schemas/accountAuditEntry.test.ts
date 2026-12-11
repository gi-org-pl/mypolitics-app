import { describe, expect, it } from "vitest";

import {
  accountAuditEntrySchema,
  accountAuditPageSchema,
} from "./accountAuditEntry";

const ADMIN_ID = "5a0c2d1e-7b3f-4e6a-9c1d-2f4b6a8c0e12";
const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";
const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional entry: an admin suspended an account.
const suspended = {
  id: "e1",
  actorAccountId: ADMIN_ID,
  targetAccountId: ACCOUNT_ID,
  action: "SUSPENDED",
  reason: "Spam w tytułach quizów.",
  details: { previous: "ACTIVE", next: "SUSPENDED" },
  createdAt: "2026-12-05T13:03:00.000Z",
};

describe("accountAuditEntrySchema", () => {
  describe("given an entry without details", () => {
    it("parses it with no details key", () => {
      const withoutDetails: Record<string, unknown> = { ...suspended };
      delete withoutDetails.details;

      expect(accountAuditEntrySchema.parse(withoutDetails)).toMatchObject({
        id: "e1",
        action: "SUSPENDED",
      });
    });
  });

  describe("given a suspension", () => {
    it("reads who, whom, why and when, without details it does not need", () => {
      expect(accountAuditEntrySchema.parse(suspended)).toEqual({
        id: "e1",
        action: "SUSPENDED",
        actorAccountId: ADMIN_ID,
        targetAccountId: ACCOUNT_ID,
        reason: "Spam w tytułach quizów.",
        createdAt: "2026-12-05T13:03:00.000Z",
      });
    });
  });

  describe("given roles changed by the Google groups", () => {
    it("reads no actor and both lists of roles, leaving unknown roles out", () => {
      expect(
        accountAuditEntrySchema.parse({
          ...suspended,
          actorAccountId: null,
          action: "ROLES_CHANGED",
          reason: "Google Workspace groups",
          details: {
            previous: ["CREATOR"],
            next: ["CREATOR", "ADMIN", "MODERATOR"],
          },
        }),
      ).toMatchObject({
        action: "ROLES_CHANGED",
        actorAccountId: undefined,
        roles: { previous: ["CREATOR"], next: ["CREATOR", "ADMIN"] },
      });
    });
  });

  describe("given roles changed without readable lists", () => {
    it("reads the action without roles", () => {
      expect(
        accountAuditEntrySchema.parse({
          ...suspended,
          action: "ROLES_CHANGED",
          details: { previous: "CREATOR" },
        }).roles,
      ).toBeUndefined();
    });
  });

  describe.each([
    "OWNER_ASSIGNED",
    "SURVEY_PUBLISHED",
    "SURVEY_SENT_BACK_FOR_FIXES",
    "SURVEY_REJECTED",
    "SURVEY_REMOVED",
    "SURVEY_REPLACED_BY_NEWER_VERSION",
  ])("given the quiz step %s", (action) => {
    it("reads the quiz", () => {
      expect(
        accountAuditEntrySchema.parse({
          ...suspended,
          action,
          details: {
            surveyId: SURVEY_ID,
            previousStatus: "READY_FOR_REVIEW",
            newStatus: "PUBLISHED",
          },
        }).surveyId,
      ).toBe(SURVEY_ID);
    });
  });

  describe("given an action the app does not know yet", () => {
    it("keeps the entry without the action", () => {
      expect(
        accountAuditEntrySchema.parse({
          ...suspended,
          action: "ACCOUNT_MERGED",
          details: "odd",
          reason: null,
        }),
      ).toMatchObject({ id: "e1", action: undefined, reason: "" });
    });
  });

  describe("given an entry without an id", () => {
    it("fails", () => {
      expect(
        accountAuditEntrySchema.safeParse({ ...suspended, id: "" }).success,
      ).toBe(false);
    });
  });
});

describe("accountAuditPageSchema", () => {
  describe("given a page of entries", () => {
    it("reads the entries and the paging", () => {
      expect(
        accountAuditPageSchema.parse({
          data: [suspended],
          meta: { page: 1, pageSize: 20, totalCount: 1, totalPages: 1 },
        }),
      ).toMatchObject({
        entries: [{ id: "e1" }],
        page: 1,
        pageSize: 20,
        totalCount: 1,
        totalPages: 1,
      });
    });
  });

  describe("given an answer without paging", () => {
    it("fails", () => {
      expect(accountAuditPageSchema.safeParse({ data: [] }).success).toBe(
        false,
      );
    });
  });
});
