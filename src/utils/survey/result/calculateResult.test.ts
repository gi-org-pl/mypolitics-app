import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";

import { calculateResult } from "./calculateResult";

const toOrientations = (...ids: string[]) =>
  ids.map((id) => createOrientation(id, id));

// Two topics, one with a weight, and a question of none.
//
//   tax    economy (1.5)  a1: left 2          a2: right 3
//   work   economy (1.5)  a1: left 1, green 1 a2: left 4
//   river  nature (1)     a1: green 2         a2: right 1
//   free   none           a1: free 5          a2: nothing
const QUIZ = {
  orientations: toOrientations("left", "right", "green", "free", "unused"),
  categories: [
    createSurveyCategory("economy", { weight: 1.5 }),
    createSurveyCategory("nature", { weight: 1 }),
  ],
  questions: [
    createScoredQuestion(
      "tax",
      [
        [2, ["left"]],
        [3, ["right"]],
      ],
      { categoryId: "economy" },
    ),
    createScoredQuestion(
      "work",
      [
        [1, ["left", "green"]],
        [4, ["left"]],
      ],
      { categoryId: "economy" },
    ),
    createScoredQuestion(
      "river",
      [
        [2, ["green"]],
        [1, ["right"]],
      ],
      { categoryId: "nature" },
    ),
    createScoredQuestion("free", [
      [5, ["free"]],
      [1, []],
    ]),
  ],
};

const toAnswers = (...answerIds: string[]) =>
  answerIds.map((answerId) => ({
    questionId: answerId.split("-")[0],
    answerId,
  }));

const calculate = (
  answerIds: string[],
  prioritizedCategoryIds: string[] = [],
  quiz: Parameters<typeof calculateResult>[0] = QUIZ,
) =>
  calculateResult(quiz, {
    answers: toAnswers(...answerIds),
    prioritizedCategoryIds,
  }).orientations.map(({ id, points, maxPossible }) => [
    id,
    points,
    maxPossible,
  ]);

describe("calculateResult()", () => {
  describe("given an answer to every question", () => {
    it("gives each orientation its points and the most it could get, in the order of the quiz", () => {
      expect(calculate(["tax-a1", "work-a1", "river-a2", "free-a1"])).toEqual([
        ["left", 3, 6],
        ["right", 1, 4],
        ["green", 1, 3],
        ["free", 5, 5],
        ["unused", 0, 0],
      ]);
    });

    it("does not depend on the order of the answers", () => {
      expect(calculate(["free-a1", "river-a2", "work-a1", "tax-a1"])).toEqual(
        calculate(["tax-a1", "work-a1", "river-a2", "free-a1"]),
      );
    });
  });

  describe("given skipped questions", () => {
    it("counts them in the most an orientation could get", () => {
      expect(calculate(["tax-a2"])).toEqual([
        ["left", 0, 6],
        ["right", 3, 4],
        ["green", 0, 3],
        ["free", 0, 5],
        ["unused", 0, 0],
      ]);
    });

    it("gives no points when all of them were skipped", () => {
      expect(calculate([])).toEqual([
        ["left", 0, 6],
        ["right", 0, 4],
        ["green", 0, 3],
        ["free", 0, 5],
        ["unused", 0, 0],
      ]);
    });
  });

  describe("given prioritised topics", () => {
    it("multiplies the points and the most by the weight of the topic", () => {
      expect(calculate(["tax-a2", "work-a1", "river-a1"], ["economy"])).toEqual(
        [
          ["left", 1.5, 9],
          ["right", 4.5, 5.5],
          ["green", 3.5, 3.5],
          ["free", 0, 5],
          ["unused", 0, 0],
        ],
      );
    });

    it("changes nothing for a topic with a weight of 1, or one the quiz does not have", () => {
      const answers = ["tax-a2", "work-a1", "river-a1"];

      expect(calculate(answers, ["nature", "unknown"])).toEqual(
        calculate(answers),
      );
    });

    it("does not round", () => {
      expect(
        calculate(["q-a1"], ["topic"], {
          orientations: toOrientations("left"),
          categories: [createSurveyCategory("topic", { weight: 1.1 })],
          questions: [
            createScoredQuestion("q", [[0.7, ["left"]]], {
              categoryId: "topic",
            }),
          ],
        }),
      ).toEqual([["left", 0.7 * 1.1, 0.7 * 1.1]]);
    });
  });

  describe("given answers that favour two orientations alike", () => {
    it("gives both the same numbers", () => {
      expect(
        calculate(["q1-a1", "q2-a1"], [], {
          orientations: toOrientations("one", "other"),
          categories: [],
          questions: [
            createScoredQuestion("q1", [[2, ["one", "other"]]]),
            createScoredQuestion("q2", [
              [1, ["one", "other"]],
              [3, ["other", "one"]],
            ]),
          ],
        }),
      ).toEqual([
        ["one", 3, 5],
        ["other", 3, 5],
      ]);
    });
  });

  describe("given what a stored result can hold", () => {
    it("counts an answer stored twice twice, as the API does", () => {
      expect(calculate(["tax-a1", "tax-a1"])[0]).toEqual(["left", 4, 6]);
    });

    it("counts an orientation an answer lists twice twice in the points, once in the most", () => {
      expect(
        calculate(["q-a1"], [], {
          orientations: toOrientations("left"),
          categories: [],
          questions: [createScoredQuestion("q", [[2, ["left", "left"]]])],
        }),
      ).toEqual([["left", 4, 2]]);
    });

    it.each([
      ["a question", [{ questionId: "unknown", answerId: "tax-a1" }]],
      ["an answer", [{ questionId: "tax", answerId: "river-a1" }]],
    ])("throws at %s the quiz does not have", (_, answers) => {
      expect(() => calculateResult(QUIZ, { answers })).toThrow();
    });
  });
});
