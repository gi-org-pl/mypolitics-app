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
});
