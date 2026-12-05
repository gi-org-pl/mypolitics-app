import { describe, expect, it } from "vitest";

import { MOCK_ID_SUFFIXES, MOCK_SCALE_ANSWERS } from "./quiz-mocks";
import { SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE } from "./survey";

describe("the constants of the mocks of whole quizzes", () => {
  describe("MOCK_ID_SUFFIXES", () => {
    it("keeps the identifiers made from a survey apart: the survey, its project and its sections", () => {
      expect(MOCK_ID_SUFFIXES.project).toBeGreaterThan(0);
      expect(MOCK_ID_SUFFIXES.resultSection).toBeGreaterThan(
        MOCK_ID_SUFFIXES.project,
      );
    });

    it("keeps the identifiers made from a question apart: the question and its answers", () => {
      expect(MOCK_ID_SUFFIXES.answer).toBeGreaterThan(0);
    });
  });

  describe("MOCK_SCALE_ANSWERS", () => {
    it("are the four steps of the scale in the app's Polish wordings, in order", () => {
      expect(
        MOCK_SCALE_ANSWERS.map(({ text }) =>
          SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE.pl.get(text.toLowerCase()),
        ),
      ).toEqual(["strongly-agree", "agree", "disagree", "strongly-disagree"]);
    });

    it("weigh the strong steps twice the others, agreeing then disagreeing", () => {
      expect(
        MOCK_SCALE_ANSWERS.map(({ weight, side }) => [weight, side]),
      ).toEqual([
        [2, "agree"],
        [1, "agree"],
        [1, "disagree"],
        [2, "disagree"],
      ]);
    });
  });
});
