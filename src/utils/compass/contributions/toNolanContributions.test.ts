import { describe, expect, it } from "vitest";

import { CATEGORY_COLORS } from "@/constants/results";

import { blockQuiz } from "./contributions.fixtures";
import { toNolanContributions } from "./toNolanContributions";

// The taker of the block quiz: right, up, left, and the question of no axis.
const ANSWERS = [
  { questionId: "q1", answerId: "q1-a1" },
  { questionId: "q2", answerId: "q2-a1" },
  { questionId: "q3", answerId: "q3-a2" },
  { questionId: "q4", answerId: "q4-a1" },
];

describe("toNolanContributions()", () => {
  describe("given the answers of a result", () => {
    const contributions = toNolanContributions(blockQuiz, ANSWERS, []);

    it("names and colours the arrows by the category's place in the quiz", () => {
      expect(
        contributions?.arrows.map(({ categoryName, color, kind }) => [
          categoryName,
          color,
          kind,
        ]),
      ).toEqual([
        ["Kategoria a", CATEGORY_COLORS[0], "arrow"],
        ["Kategoria b", CATEGORY_COLORS[1], "arrow"],
        ["Kategoria c", CATEGORY_COLORS[2], "none"],
      ]);
    });

    it("ends where the result stands", () => {
      expect(contributions?.position).toEqual({ x: 0, y: 1 });
    });

    it("lists the answers that moved each axis with the texts of their questions and answers", () => {
      expect(contributions?.horizontal.answers).toEqual([
        {
          questionNumber: 1,
          categoryId: "a",
          thesis: blockQuiz.questions[0].text,
          answer: blockQuiz.questions[0].possibleAnswers[0].text,
          move: 0.5,
        },
        {
          questionNumber: 3,
          categoryId: "b",
          thesis: blockQuiz.questions[2].text,
          answer: blockQuiz.questions[2].possibleAnswers[1].text,
          move: -0.5,
        },
      ]);
      expect(contributions?.vertical.answers).toHaveLength(1);
      expect(contributions?.vertical.answers[0].move).toBe(1);
    });

    it("zooms the map to the arrows, the start and the result", () => {
      expect(contributions?.window.half).toBeGreaterThan(0.5);
      expect(contributions?.window.half).toBeLessThanOrEqual(1);
    });
  });

  describe("given questions of a category the quiz does not list", () => {
    const contributions = toNolanContributions(
      {
        ...blockQuiz,
        categories: blockQuiz.categories.filter(({ id }) => id !== "b"),
      },
      ANSWERS,
      [],
    );

    it("draws no arrow for that category, and none without a name", () => {
      expect(
        contributions?.arrows.map(({ categoryName, color }) => [
          categoryName,
          color,
        ]),
      ).toEqual([
        ["Kategoria a", CATEGORY_COLORS[0]],
        ["Kategoria c", CATEGORY_COLORS[1]],
      ]);
    });

    it("still ends where the result stands", () => {
      expect(contributions?.position).toEqual({ x: 0, y: 1 });
    });
  });

  describe("given a result without answers", () => {
    it("gives nothing", () => {
      expect(toNolanContributions(blockQuiz, [], [])).toBeUndefined();
    });
  });

  describe("given a quiz without a compass", () => {
    it("gives nothing", () => {
      expect(
        toNolanContributions({ ...blockQuiz, axes: [] }, ANSWERS, []),
      ).toBeUndefined();
    });
  });
});
