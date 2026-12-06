import { describe, expect, it } from "vitest";

import type { SurveyPhase } from "@/types/survey";

import { getCurrentQuestionIndex } from "./getCurrentQuestionIndex";

describe("getCurrentQuestionIndex()", () => {
  describe("given a session in its questions", () => {
    it("is the first question not done yet", () => {
      expect(getCurrentQuestionIndex({ phase: "questions", entries: [] })).toBe(
        0,
      );
      expect(
        getCurrentQuestionIndex({
          phase: "questions",
          entries: [{ questionId: "q1" }, { questionId: "q2", answerId: "a" }],
        }),
      ).toBe(2);
    });
  });

  describe("given a session in any other phase", () => {
    it.each<SurveyPhase>([
      "category-select",
      "checkpoints",
      "demographics",
      "email-capture",
      "results-calculation",
    ])("has no question on screen in %s", (phase) => {
      expect(
        getCurrentQuestionIndex({ phase, entries: [{ questionId: "q1" }] }),
      ).toBeUndefined();
    });
  });
});
