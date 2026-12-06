import { describe, expect, it } from "vitest";

import { DRAFT_SUMMARY } from "./myQuizzes.fixtures";
import { toMyQuizFromDraft } from "./toMyQuizFromDraft";

describe("toMyQuizFromDraft()", () => {
  describe("given a draft of this browser", () => {
    it("keeps where it is, its counts and its last change", () => {
      expect(toMyQuizFromDraft(DRAFT_SUMMARY)).toEqual({
        id: "d1",
        source: "device",
        title: "Szkoła marzeń",
        status: "draft",
        changedAt: "2026-12-06T08:00:00.000Z",
        questionCount: 12,
        orientationCount: 4,
      });
    });
  });

  describe("given a draft sent for review", () => {
    it("waits for review", () => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, status: "in_review" }).status,
      ).toBe("in-review");
    });
  });

  describe("given a draft without a title", () => {
    it.each([undefined, ""])("has no title for %j", (title) => {
      expect(toMyQuizFromDraft({ ...DRAFT_SUMMARY, title }).title).toBe(
        undefined,
      );
    });
  });
});
