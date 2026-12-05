import { describe, expect, it } from "vitest";

import type { SurveyQuestion } from "@/types/survey";
import { getRunningCompass } from "@/utils/running-state/compass/getRunningCompass";
import { compassQuiz } from "@/utils/running-state/getRunningState.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createDoneQuestions } from "@/utils/vitest/survey/createDoneQuestions";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";

import { getChoiceContributions } from "./getChoiceContributions";
import { CONTRADICTORY_ANSWERS, toDoneQuestions } from "./region.fixtures";
import { toSidePosition } from "./toSidePosition";

const FULL = { points: 0, maximum: 1 };

describe("getChoiceContributions()", () => {
  describe("given the questions of a compass quiz", () => {
    const done = createDoneQuestions(compassQuiz, [
      "q1-a3",
      undefined,
      "q3-a1",
    ]);
    const contributions = getChoiceContributions(compassQuiz, done, []);

    it("gives one entry per done question", () => {
      expect(contributions).toHaveLength(3);
    });

    it("gives what each answer adds to the four sides", () => {
      // The third answer goes to the end of the horizontal axis and the start
      // of the vertical one.
      expect(contributions?.[0]?.answers[2]).toEqual([
        { points: 0, maximum: 1 },
        { points: 1, maximum: 1 },
        { points: 1, maximum: 1 },
        { points: 0, maximum: 1 },
      ]);
    });

    it("gives the full maximum and no points for a skip", () => {
      expect(contributions?.[0]?.skipped).toEqual([FULL, FULL, FULL, FULL]);
    });

    it("gives the place of the chosen answer, and null for a skip", () => {
      expect(contributions?.map((entry) => entry?.chosen)).toEqual([
        2,
        null,
        0,
      ]);
    });
  });

  describe("given a question that feeds neither axis", () => {
    it("gives no entry for it", () => {
      const questions: SurveyQuestion[] = [
        createScoredQuestion("q1", [[1, ["hp", "vp"]]]),
        createScoredQuestion("other", [[1, []]]),
      ];
      const quiz = { ...compassQuiz, questions };

      expect(
        getChoiceContributions(
          quiz,
          createDoneQuestions(quiz, ["q1-a1", "other-a1"]),
          [],
        )?.[1],
      ).toBeUndefined();
    });
  });

  describe("given a prioritised category", () => {
    it("multiplies what its questions give", () => {
      const quiz = {
        ...compassQuiz,
        categories: [createSurveyCategory("c", { weight: 2 })],
        questions: compassQuiz.questions.map((question) => ({
          ...question,
          categoryId: "c",
        })),
      };
      const [first] =
        getChoiceContributions(quiz, createDoneQuestions(quiz, ["q1-a1"]), [
          "c",
        ]) ?? [];

      expect(first?.answers[0][1]).toEqual({ points: 2, maximum: 2 });
    });
  });

  describe("given a quiz without a compass", () => {
    it("is null", () => {
      expect(
        getChoiceContributions(
          { ...compassQuiz, axes: [] },
          createDoneQuestions(compassQuiz, ["q1-a1"]),
          [],
        ),
      ).toBeNull();
    });
  });

  describe("given a whole result of the identity quiz", () => {
    it("adds up to the position of the running compass", () => {
      const done = toDoneQuestions(CONTRADICTORY_ANSWERS);
      const totals = [0, 1, 2, 3].map((side) =>
        (getChoiceContributions(identityQuiz, done, []) ?? []).reduce(
          (sum, entry) => {
            const chosen =
              entry &&
              (entry.chosen === null
                ? entry.skipped
                : entry.answers[entry.chosen]);

            return chosen
              ? {
                  points: sum.points + chosen[side].points,
                  maximum: sum.maximum + chosen[side].maximum,
                }
              : sum;
          },
          { points: 0, maximum: 0 },
        ),
      );
      const position = toSidePosition(totals);
      const expected = getRunningCompass(identityQuiz, done, [])?.trail.at(-1);

      expect(position?.x).toBeCloseTo(expected?.x ?? Number.NaN, 12);
      expect(position?.y).toBeCloseTo(expected?.y ?? Number.NaN, 12);
    });
  });
});
