import { describe, expect, it } from "vitest";

import { toMockId } from "@/services/api/utils/mock/toMockId";

import {
  MOCK_ID_SUFFIXES,
  MOCK_SCALE_ANSWERS,
  MOCKED_QUIZ_SOURCES,
} from "./quiz-mocks";
import {
  MOCKED_QUIZ_PROJECT_IDS,
  SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
} from "./survey";

describe("the constants of the mocks of whole quizzes", () => {
  describe("MOCKED_QUIZ_SOURCES and MOCKED_QUIZ_PROJECT_IDS", () => {
    it("name the same quizzes, each with the project the mock makes for it", () => {
      expect(
        Object.fromEntries(
          Object.entries(MOCKED_QUIZ_SOURCES).map(
            ([slug, { legacySurveyId }]) => [
              slug,
              toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project),
            ],
          ),
        ),
      ).toEqual(MOCKED_QUIZ_PROJECT_IDS);
    });
  });

  describe("MOCK_ID_SUFFIXES", () => {
    it("keeps the identifiers made from one parent apart", () => {
      // The parent itself (no suffix), its project, the steps of the scale
      // and the first answer of the author's own.
      const suffixes = [
        0,
        MOCK_ID_SUFFIXES.project,
        ...MOCK_SCALE_ANSWERS.map(
          (_, index) => MOCK_ID_SUFFIXES.scaleAnswer + index,
        ),
        MOCK_ID_SUFFIXES.customAnswer,
      ];

      expect(new Set(suffixes).size).toBe(suffixes.length);
      expect(Math.max(...suffixes.slice(0, -1))).toBeLessThan(
        MOCK_ID_SUFFIXES.customAnswer,
      );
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
