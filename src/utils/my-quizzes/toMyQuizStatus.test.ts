import { describe, expect, it } from "vitest";

import { toMyQuizStatus } from "./toMyQuizStatus";

describe("toMyQuizStatus()", () => {
  describe("given a draft", () => {
    it("is a draft", () => {
      expect(toMyQuizStatus("DRAFT", false)).toBe("draft");
    });
  });

  describe("given a quiz sent back for fixes", () => {
    it("was returned", () => {
      expect(toMyQuizStatus("BACK_FOR_FIXES", false)).toBe("returned");
    });
  });

  describe("given a quiz in review", () => {
    it("waits for the reviewer", () => {
      expect(toMyQuizStatus("READY_FOR_REVIEW", false)).toBe("in-review");
    });
  });

  describe.each([
    "PUBLISHED",
    "NEWER_VERSION_PUBLISHED",
  ] as const)("given a %s quiz", (status) => {
    it("is published when public", () => {
      expect(toMyQuizStatus(status, true)).toBe("published");
    });

    it("is reachable only by its link otherwise", () => {
      expect(toMyQuizStatus(status, false)).toBe("unlisted");
    });
  });

  describe("given a quiz the review closed", () => {
    it.each([
      ["REJECTED", "rejected"],
      ["REMOVED", "removed"],
    ] as const)("says %s as %s", (status, expected) => {
      expect(toMyQuizStatus(status, true)).toBe(expected);
    });
  });
});
