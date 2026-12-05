import { describe, expect, it } from "vitest";

import { UNSCALED_ANSWER_DISTANCE } from "@/constants/comparison";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { getGroupSplit } from "./getGroupSplit";

const scale = createSurveyQuestion("q1", [
  "Zdecydowanie za",
  "Częściowo za",
  "Częściowo przeciw",
  "Zdecydowanie przeciw",
]);
const choice = createSurveyQuestion("q2", ["a", "b", "c"], {
  answerType: "one-of-many",
});
const answer = (id: string) => ({ id });

describe("getGroupSplit()", () => {
  describe("given a group that chose the same answer", () => {
    it("is unanimous, with no spread", () => {
      expect(
        getGroupSplit(scale, [
          answer("q1-a2"),
          answer("q1-a2"),
          answer("q1-a2"),
        ]),
      ).toEqual({
        spread: 0,
        isUnanimous: true,
      });
      expect(getGroupSplit(choice, [answer("q2-a1"), answer("q2-a1")])).toEqual(
        {
          spread: 0,
          isUnanimous: true,
        },
      );
    });
  });

  describe("given a group spread over the scale", () => {
    it("returns the steps between the lowest and the highest answer", () => {
      expect(
        getGroupSplit(scale, [
          answer("q1-a2"),
          answer("q1-a4"),
          answer("q1-a1"),
        ]),
      ).toEqual({
        spread: 3,
        isUnanimous: false,
      });
    });
  });

  describe("given different answers to a question with no scale", () => {
    it("returns the distance of a different answer", () => {
      expect(getGroupSplit(choice, [answer("q2-a1"), answer("q2-a3")])).toEqual(
        {
          spread: UNSCALED_ANSWER_DISTANCE,
          isUnanimous: false,
        },
      );
    });
  });

  describe("given people who did not answer", () => {
    it("leaves them out", () => {
      expect(
        getGroupSplit(scale, [answer("q1-a1"), undefined, answer("q1-a1")]),
      ).toEqual({
        spread: 0,
        isUnanimous: true,
      });
    });

    it("has nothing to compare with fewer than two answers", () => {
      expect(getGroupSplit(scale, [answer("q1-a1"), undefined])).toEqual({
        isUnanimous: false,
      });
    });
  });
});
