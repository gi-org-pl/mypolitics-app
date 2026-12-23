import { describe, expect, it } from "vitest";

import { moveAnswerPoints } from "./moveAnswerPoints";

type Question = Parameters<typeof moveAnswerPoints>[0][number];

const createQuestion = (
  id: string,
  answers: Record<string, string[]>,
): Question => ({
  id,
  categoryId: "society",
  text: `Question ${id}`,
  explanation: null,
  answerType: "AGREE_OR_DISAGREE",
  status: "LIVE",
  position: 0,
  possibleAnswers: Object.entries(answers).map(
    ([answerId, orientationIds]) => ({
      id: answerId,
      text: answerId,
      weight: 3,
      orientationIds,
    }),
  ),
});

const questions = [
  createQuestion("first", {
    agree: ["left", "green", "liberal"],
    disagree: ["green"],
  }),
  createQuestion("second", { yes: ["green", "right"] }),
];

const toOrientationIds = (given: readonly Question[]) =>
  Object.fromEntries(
    given.flatMap(({ possibleAnswers }) =>
      possibleAnswers.map(({ id, orientationIds }) => [id, orientationIds]),
    ),
  );

describe("moveAnswerPoints", () => {
  describe("given the answers of a move", () => {
    const moved = moveAnswerPoints(questions, [
      { from: "green", to: "right", answerIds: ["agree"] },
    ]);

    it("writes the new orientation in the place of the old one, only in them", () => {
      expect(toOrientationIds(moved)).toEqual({
        agree: ["left", "right", "liberal"],
        disagree: ["green"],
        yes: ["green", "right"],
      });
    });

    it("keeps everything else of the questions, and the ones it was given", () => {
      expect(moved[0].possibleAnswers[0]).toMatchObject({
        id: "agree",
        text: "agree",
        weight: 3,
      });
      expect(moved[1]).toEqual(questions[1]);
      expect(toOrientationIds(questions).agree).toEqual([
        "left",
        "green",
        "liberal",
      ]);
    });
  });

  describe("given two moves of one answer", () => {
    it("makes both", () => {
      expect(
        toOrientationIds(
          moveAnswerPoints(questions, [
            { from: "left", to: "right", answerIds: ["agree"] },
            { from: "green", to: "brown", answerIds: ["agree", "disagree"] },
          ]),
        ),
      ).toMatchObject({
        agree: ["right", "brown", "liberal"],
        disagree: ["brown"],
      });
    });
  });

  describe("given no moves", () => {
    it("leaves the questions as they are", () => {
      expect(moveAnswerPoints(questions, [])).toEqual(questions);
    });
  });

  describe("given an answer the quiz does not have", () => {
    it("throws", () => {
      expect(() =>
        moveAnswerPoints(questions, [
          { from: "green", to: "right", answerIds: ["maybe"] },
        ]),
      ).toThrow("No answer maybe to move the points of");
    });
  });

  describe("given an answer that does not feed the old orientation", () => {
    it("throws", () => {
      expect(() =>
        moveAnswerPoints(questions, [
          { from: "left", to: "right", answerIds: ["disagree"] },
        ]),
      ).toThrow("The answer disagree has no points to move");
    });
  });

  describe("given an answer that feeds the new orientation already", () => {
    it("throws", () => {
      expect(() =>
        moveAnswerPoints(questions, [
          { from: "green", to: "right", answerIds: ["yes"] },
        ]),
      ).toThrow("The answer yes has no points to move");
    });
  });
});
