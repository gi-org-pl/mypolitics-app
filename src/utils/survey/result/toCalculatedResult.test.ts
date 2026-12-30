import { describe, expect, it } from "vitest";

import {
  identityFriendResult,
  identityQuizResult,
  identityResultQuiz,
} from "@/utils/result-modules/identityQuizResult.fixtures";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";
import { createSurveyResult } from "@/utils/vitest/survey/createSurveyResult";

import { toCalculatedResult } from "./toCalculatedResult";

const SURVEY = createSurvey({
  orientations: ["left", "right", "free", "strict"].map((id) =>
    createOrientation(id, id),
  ),
  axes: [
    createSurveyAxis("economy", ["left"], ["right"]),
    createSurveyAxis("state", ["free"], ["strict"]),
  ],
  questions: [
    createScoredQuestion("q1", [
      [2, ["left"]],
      [2, ["right"]],
    ]),
    createScoredQuestion("q2", [
      [1, ["left", "free"]],
      [1, ["right", "strict"]],
    ]),
    createScoredQuestion("q3", [
      [3, ["free"]],
      [3, ["strict"]],
    ]),
  ],
});

const STORED = createSurveyResult({
  surveyId: SURVEY.id,
  createdAt: "2026-12-30T10:00:00.000Z",
  answers: [
    { questionId: "q1", answerId: "q1-a2" },
    { questionId: "q2", answerId: "q2-a1" },
    { questionId: "q3", answerId: "q3-a1" },
  ],
});

describe("toCalculatedResult()", () => {
  describe("given a stored result of the survey", () => {
    it("gives it the scores of its answers, and keeps the rest", async () => {
      expect(await toCalculatedResult(STORED, SURVEY)).toEqual({
        ...STORED,
        isCalculated: true,
        scores: {
          left: { points: 1, maximum: 3 },
          right: { points: 2, maximum: 3 },
          free: { points: 4, maximum: 4 },
          strict: { points: 0, maximum: 4 },
        },
      });
    });

    it.each([
      ["of a quiz with every kind of module", moduleQuiz, moduleQuizResult],
      ["on one side of the compass", identityResultQuiz, identityQuizResult],
      [
        "on the other side of the compass",
        identityResultQuiz,
        identityFriendResult,
      ],
    ])(
      "draws the modules the API's numbers draw: a result %s",
      async (_, survey, { scores, answers }) => {
        const stored = createSurveyResult({ surveyId: survey.id, answers });
        const calculated = await toCalculatedResult(stored, survey);

        expect(resolveResult(survey, calculated)).toEqual(
          resolveResult(survey, { ...stored, scores }),
        );
      },
    );
  });

  describe("given a result the API calculated", () => {
    it("leaves the numbers of the API", async () => {
      const calculated = { ...STORED, isCalculated: true };

      expect(await toCalculatedResult(calculated, SURVEY)).toBe(calculated);
    });
  });

  describe("given a result that cannot be calculated", () => {
    it.each([
      ["it is of another survey", { surveyId: "another" }],
      ["it names no survey", { surveyId: undefined }],
      [
        "an answer is not of the survey",
        { answers: [{ questionId: "q9", answerId: "q9-a1" }] },
      ],
    ])("leaves it as it was: %s", async (_, overrides) => {
      const result = { ...STORED, ...overrides };

      expect(await toCalculatedResult(result, SURVEY)).toBe(result);
    });
  });
});
