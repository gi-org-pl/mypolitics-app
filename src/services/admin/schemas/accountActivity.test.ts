import { describe, expect, it } from "vitest";

import {
  accountSessionPageSchema,
  accountSignInPageSchema,
  signInMethodSchema,
} from "./accountActivity";

const meta = { page: 2, pageSize: 10, totalCount: 25, totalPages: 3 };

describe("signInMethodSchema", () => {
  describe("given a method the app knows", () => {
    it("reads it as sent", () => {
      expect(signInMethodSchema.parse("google")).toBe("google");
    });
  });

  describe("given another method or none", () => {
    it("reads none", () => {
      expect(signInMethodSchema.parse("passkey")).toBeUndefined();
      expect(signInMethodSchema.parse(null)).toBeUndefined();
      expect(signInMethodSchema.parse(undefined)).toBeUndefined();
    });
  });
});

describe("accountSignInPageSchema", () => {
  describe("given a page of sign-ins", () => {
    it("reads the sign-ins and the paging", () => {
      expect(
        accountSignInPageSchema.parse({
          data: [
            { method: "password", signedInAt: "2026-12-01T09:30:00.000Z" },
          ],
          meta,
        }),
      ).toEqual({
        items: [{ method: "password", signedInAt: "2026-12-01T09:30:00.000Z" }],
        page: 2,
        totalPages: 3,
      });
    });
  });

  describe("given a sign-in without its time", () => {
    it("fails", () => {
      expect(
        accountSignInPageSchema.safeParse({
          data: [{ method: "google" }],
          meta,
        }).success,
      ).toBe(false);
    });
  });
});

describe("accountSessionPageSchema", () => {
  describe("given a session with a start and one without", () => {
    it("reads the start of the first and none of the second", () => {
      expect(
        accountSessionPageSchema.parse({
          data: [
            {
              id: "s1",
              method: "google",
              startedAt: "2026-12-01T09:30:00.000Z",
              expiresAt: "2026-12-31T10:00:00.000Z",
            },
            {
              id: "s2",
              method: "password",
              startedAt: null,
              expiresAt: "2026-12-30T10:00:00.000Z",
            },
          ],
          meta,
        }).items,
      ).toEqual([
        {
          id: "s1",
          method: "google",
          startedAt: "2026-12-01T09:30:00.000Z",
          expiresAt: "2026-12-31T10:00:00.000Z",
        },
        {
          id: "s2",
          method: "password",
          startedAt: undefined,
          expiresAt: "2026-12-30T10:00:00.000Z",
        },
      ]);
    });
  });

  describe("given a session without the start key", () => {
    it("reads it", () => {
      expect(
        accountSessionPageSchema.parse({
          data: [{ id: "s3", method: "google", expiresAt: "2026-12-31" }],
          meta,
        }).items,
      ).toEqual([{ id: "s3", method: "google", expiresAt: "2026-12-31" }]);
    });
  });
});
