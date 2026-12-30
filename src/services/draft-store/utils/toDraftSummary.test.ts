import { describe, expect, it } from "vitest";

import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toDraftSummary } from "./toDraftSummary";

describe("toDraftSummary()", () => {
  describe("given a draft", () => {
    it("returns its line for the list, with the title in its default language", () => {
      expect(
        toDraftSummary(createTestDraft(), "2026-12-05T12:00:00.000Z"),
      ).toEqual({
        id: DRAFT_ID,
        title: "Jakie miasto chcesz?",
        status: "draft",
        updatedAt: "2026-12-05T12:00:00.000Z",
        questionCount: 1,
        orientationCount: 2,
      });
    });
  });

  describe("given a draft without a title", () => {
    it("has no title", () => {
      expect(
        toDraftSummary({ ...createTestDraft(), copies: [] }, "x").title,
      ).toBeUndefined();
    });
  });

  describe("given a draft with a note of a reviewer", () => {
    it("carries the note", () => {
      const draft = { ...createTestDraft(), review: { note: "Fix the axes" } };

      expect(toDraftSummary(draft, "x").reviewNote).toBe("Fix the axes");
    });
  });

  describe("given a draft read from a quiz on the API", () => {
    it("names that quiz and when it was read", () => {
      const source = {
        kind: "api" as const,
        ref: "s1",
        importedAt: "2026-12-05T10:00:00.000Z",
      };

      expect(
        toDraftSummary({ ...createTestDraft(), source }, "x").source,
      ).toEqual({ surveyId: "s1", importedAt: "2026-12-05T10:00:00.000Z" });
    });
  });

  describe("given a draft without a note, or with an empty one", () => {
    it.each([
      ["no review", undefined],
      ["an empty note", { note: "" }],
      ["a review without a note", {}],
    ])("has no note for %s", (_, review) => {
      const summary = toDraftSummary({ ...createTestDraft(), review }, "x");

      expect(summary).not.toHaveProperty("reviewNote");
    });
  });
});
