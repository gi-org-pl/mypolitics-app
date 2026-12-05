import { describe, expect, it } from "vitest";

import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { getRunningCompass } from "@/utils/running-state/compass/getRunningCompass";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createDoneQuestions } from "@/utils/vitest/survey/createDoneQuestions";

import { blockQuiz } from "./contributions.fixtures";
import { getContributionPath } from "./getContributionPath";

// The taker of the block quiz: right, up, left, and the question of no axis.
const ANSWERS = ["q1-a1", "q2-a1", "q3-a2", "q4-a1"];

const pathOf = (
  answerIds: (string | undefined)[],
  prioritizedCategoryIds: string[] = [],
) =>
  getContributionPath(
    blockQuiz,
    createDoneQuestions(blockQuiz, answerIds),
    prioritizedCategoryIds,
  ) ?? [];

describe("getContributionPath()", () => {
  describe("given the answers of a whole quiz", () => {
    const path = pathOf(ANSWERS);

    it("starts at the centre, before any question", () => {
      expect(path[0]).toMatchObject({ x: 0, y: 0, questionNumber: 0 });
      expect(path).toHaveLength(ANSWERS.length + 1);
    });

    it("measures each axis against its maximum over the whole quiz", () => {
      // The horizontal sides have a maximum of 2 each, the vertical ones 1.
      expect(path.map(({ x, y }) => [x, y])).toEqual([
        [0, 0],
        [0.5, 0],
        [0.5, 1],
        [0, 1],
        [0, 1],
      ]);
    });

    it("gives each step what its answer moved, its question and its category", () => {
      expect(path[3]).toMatchObject({
        questionNumber: 3,
        questionId: "q3",
        answerId: "q3-a2",
        categoryId: "b",
        feedsCompass: true,
        move: { x: -0.5, y: 0 },
      });
    });

    it("marks a question that feeds neither axis", () => {
      expect(path[4]).toMatchObject({
        feedsCompass: false,
        move: { x: 0, y: 0 },
      });
    });
  });

  describe("given a skipped question", () => {
    it("moves nothing, and the skip still counts in the maximum", () => {
      const path = pathOf(["q1-a1", "q2-a1", undefined, "q4-a1"]);

      expect(path[3]).toMatchObject({
        answerId: undefined,
        move: { x: 0, y: 0 },
      });
      expect(path[3].x).toBe(0.5);
    });
  });

  describe("given a prioritised category", () => {
    it("weighs its questions with the category's weight", () => {
      const quiz = {
        ...blockQuiz,
        categories: blockQuiz.categories.map((category) =>
          category.id === "a" ? { ...category, weight: 2 } : category,
        ),
      };
      const path =
        getContributionPath(quiz, createDoneQuestions(quiz, ANSWERS), ["a"]) ??
        [];

      // The horizontal sides now have a maximum of 3 each.
      expect(path[1].x).toBeCloseTo(2 / 3, 12);
      expect(path[3].x).toBeCloseTo(1 / 3, 12);
    });
  });

  describe("given a whole result of the identity quiz", () => {
    it("ends exactly at the position of the running compass", () => {
      const done = getResultQuestions(
        identityQuiz,
        identityQuiz.questions.map((question) => ({
          questionId: question.id,
          answerId: question.possibleAnswers[0].id,
        })),
      );
      const path = getContributionPath(identityQuiz, done, []) ?? [];
      const position = getRunningCompass(identityQuiz, done, [])?.trail.at(-1);

      expect(path.at(-1)?.x).toBeCloseTo(position?.x ?? Number.NaN, 12);
      expect(path.at(-1)?.y).toBeCloseTo(position?.y ?? Number.NaN, 12);
    });
  });

  describe("given a quiz without a compass", () => {
    it("is null", () => {
      expect(
        getContributionPath(
          { ...blockQuiz, axes: [] },
          createDoneQuestions(blockQuiz, ANSWERS),
          [],
        ),
      ).toBeNull();
    });
  });
});
