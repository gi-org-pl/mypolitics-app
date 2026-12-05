import { describe, expect, it } from "vitest";

import { resultResponseSchema } from "@/services/api/schemas/result";
import {
  LEGACY_IDS,
  MOCK_IDS,
} from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";
import { readResult } from "@/services/api/utils/result/readResult";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { ResultLoadStatus, SurveyLoadStatus } from "@/types/survey";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

import { calculateMockResult } from "./calculateMockResult";
import { quizBundle } from "./quizBundle.fixtures";
import { toMockedQuiz } from "./toMockedQuiz";

const { survey } = toMockedQuiz(quizBundle, LEGACY_IDS.survey);
const SESSION_ID = "3f0c2a52-0c43-4a3b-9a55-1f6c2f1f0b7e";

// Strongly agreeing with the first question (the left and the party) and
// partly disagreeing with the second (the right).
const answers = [
  {
    questionId: MOCK_IDS.firstQuestion,
    answerId: MOCK_IDS.firstQuestionAnswers[0],
  },
  {
    questionId: MOCK_IDS.secondQuestion,
    answerId: MOCK_IDS.secondQuestionAnswers[2],
  },
];
const input = {
  surveyId: MOCK_IDS.survey,
  sessionId: SESSION_ID,
  prioritizedCategories: [],
  answers,
};

const toScores = (
  orientations: { id: string; points: number; maxPossible: number }[],
) =>
  Object.fromEntries(
    orientations.map(({ id, points, maxPossible }) => [
      id,
      { points, maxPossible },
    ]),
  );

describe("calculateMockResult", () => {
  describe("given the answers handed in for a mock quiz", () => {
    const result = calculateMockResult(input, survey);

    it("is the calculated result as the API sends it", () => {
      expect(result).toMatchObject({
        id: SESSION_ID,
        surveyId: MOCK_IDS.survey,
        answers,
        prioritizedCategories: [],
      });
      expect(resultResponseSchema.safeParse(result).success).toBe(true);
    });

    it("scores every orientation by the app's own running scores", () => {
      const read = readSurvey(survey, [], MOCK_IDS.survey, "pl");

      if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");

      const expected = getRunningScores(
        read.survey,
        getDoneQuestions(read.survey, answers),
        [],
      );

      expect(toScores(result.results.orientations)).toEqual(
        Object.fromEntries(
          Object.entries(expected).map(([id, { points, maximum }]) => [
            id,
            { points, maxPossible: maximum },
          ]),
        ),
      );
    });

    it("gives points to the orientations the answers fed and none to the rest", () => {
      const scores = toScores(result.results.orientations);

      expect(scores[MOCK_IDS.left].points).toBeGreaterThan(0);
      expect(scores[MOCK_IDS.party].points).toBe(scores[MOCK_IDS.left].points);
      expect(scores[MOCK_IDS.right].points).toBeGreaterThan(0);
      expect(scores[MOCK_IDS.right].points).toBeLessThan(
        scores[MOCK_IDS.right].maxPossible,
      );
      expect(scores[MOCK_IDS.ecology].points).toBe(0);
      expect(scores[MOCK_IDS.ecology].maxPossible).toBeGreaterThan(0);
    });

    it("is read by the app as a calculated result with these scores", () => {
      const read = readResult(JSON.parse(JSON.stringify(result)), SESSION_ID);

      expect(read.status).toBe(ResultLoadStatus.Ready);

      if (read.status !== ResultLoadStatus.Ready) return;

      expect(read.result).toMatchObject({
        id: SESSION_ID,
        isCalculated: true,
        surveyId: MOCK_IDS.survey,
        answers,
        prioritizedCategoryIds: [],
      });
      expect(Object.keys(read.result.scores)).toHaveLength(4);
    });
  });

  describe("given a prioritised category", () => {
    it("weighs its questions as the running scores do, and names it", () => {
      const prioritized = calculateMockResult(
        { ...input, prioritizedCategories: [MOCK_IDS.category] },
        survey,
      );
      const plain = calculateMockResult(input, survey);
      const read = readSurvey(survey, [], MOCK_IDS.survey, "pl");

      if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");

      expect(toScores(prioritized.results.orientations)[MOCK_IDS.left]).toEqual(
        {
          points: getRunningScores(
            read.survey,
            getDoneQuestions(read.survey, answers),
            [MOCK_IDS.category],
          )[MOCK_IDS.left].points,
          maxPossible: expect.any(Number),
        },
      );
      expect(prioritized.prioritizedCategories).toEqual([
        { id: MOCK_IDS.category },
      ]);
      expect(plain.prioritizedCategories).toEqual([]);
    });
  });

  describe("given a survey the app cannot read", () => {
    it("scores nothing", () => {
      expect(
        calculateMockResult(input, { ...survey, questions: [] }).results,
      ).toEqual({ orientations: [] });
    });
  });
});
