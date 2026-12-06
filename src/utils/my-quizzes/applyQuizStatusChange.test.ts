import { describe, expect, it } from "vitest";

import { applyQuizStatusChange } from "./applyQuizStatusChange";
import { createMyQuiz } from "./myQuizzes.fixtures";

const RETURNED = createMyQuiz({
  id: "a1",
  source: "account",
  status: "returned",
  reviewNote: "Pytanie 4.",
});

describe("applyQuizStatusChange()", () => {
  describe("given a returned quiz sent again", () => {
    it("waits for review without the old note", () => {
      expect(
        applyQuizStatusChange(RETURNED, {
          status: "IN_REVIEW",
          reviewNote: null,
        }),
      ).toEqual({ ...RETURNED, status: "in-review", reviewNote: undefined });
    });
  });

  describe("given a quiz taken back from review", () => {
    it("is a draft again", () => {
      const quiz = createMyQuiz({ source: "account", status: "in-review" });

      expect(
        applyQuizStatusChange(quiz, { status: "DRAFT", reviewNote: " " }),
      ).toMatchObject({ status: "draft", reviewNote: undefined });
    });

    it("is returned when the answer keeps a note", () => {
      const quiz = createMyQuiz({ source: "account", status: "in-review" });

      expect(
        applyQuizStatusChange(quiz, {
          status: "DRAFT",
          reviewNote: "Pytanie 4.",
        }),
      ).toMatchObject({ status: "returned", reviewNote: "Pytanie 4." });
    });
  });

  describe("given an approved quiz in the answer", () => {
    it("stays reachable only by its link when it was", () => {
      const quiz = createMyQuiz({ source: "account", status: "unlisted" });

      expect(
        applyQuizStatusChange(quiz, { status: "APPROVED", reviewNote: null })
          .status,
      ).toBe("unlisted");
    });

    it("is published otherwise", () => {
      expect(
        applyQuizStatusChange(RETURNED, {
          status: "APPROVED",
          reviewNote: null,
        }).status,
      ).toBe("published");
    });
  });
});
