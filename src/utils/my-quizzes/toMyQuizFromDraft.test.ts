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

  describe("given a draft a reviewer returned", () => {
    it("is returned, and carries the note", () => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, reviewNote: "Fix the axes" }),
      ).toMatchObject({ status: "returned", reviewNote: "Fix the axes" });
    });
  });

  describe("given a draft without a note", () => {
    it("is a draft with no note", () => {
      expect(toMyQuizFromDraft(DRAFT_SUMMARY)).not.toHaveProperty("reviewNote");
    });
  });

  describe("given an approved draft", () => {
    it("is published when its copy is public", () => {
      expect(
        toMyQuizFromDraft({
          ...DRAFT_SUMMARY,
          status: "approved",
          publication: { surveyId: "s1", isPublic: true },
        }).status,
      ).toBe("published");
    });

    it.each([
      ["a copy that is not public", { surveyId: "s1", isPublic: false }],
      ["no copy", undefined],
    ])("is unlisted with %s", (_, publication) => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, status: "approved", publication })
          .status,
      ).toBe("unlisted");
    });
  });
});
