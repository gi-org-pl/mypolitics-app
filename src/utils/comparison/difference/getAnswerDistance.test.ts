import { describe, expect, it } from "vitest";

import { UNSCALED_ANSWER_DISTANCE } from "@/constants/comparison";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { getAnswerDistance } from "./getAnswerDistance";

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

describe("getAnswerDistance()", () => {
  describe("given two answers on the scale", () => {
    it("returns the number of steps between them", () => {
      expect(getAnswerDistance(scale, answer("q1-a1"), [answer("q1-a4")])).toBe(
        3,
      );
      expect(getAnswerDistance(scale, answer("q1-a2"), [answer("q1-a1")])).toBe(
        1,
      );
      expect(getAnswerDistance(scale, answer("q1-a3"), [answer("q1-a3")])).toBe(
        0,
      );
    });
  });

  describe("given scale answers sent in another order", () => {
    it("counts the steps of the scale, not the places in the list", () => {
      const shuffled = createSurveyQuestion("q3", [
        "Przeciw",
        "Zdecydowanie przeciw",
        "Za",
        "Zdecydowanie za",
      ]);

      expect(
        getAnswerDistance(shuffled, answer("q3-a4"), [answer("q3-a2")]),
      ).toBe(3);
      expect(
        getAnswerDistance(shuffled, answer("q3-a3"), [answer("q3-a2")]),
      ).toBe(2);
    });
  });

  describe("given an orientation with several answers on the scale", () => {
    it("measures to the nearest of them", () => {
      expect(
        getAnswerDistance(scale, answer("q1-a4"), [
          answer("q1-a1"),
          answer("q1-a2"),
        ]),
      ).toBe(2);
      expect(
        getAnswerDistance(scale, answer("q1-a2"), [
          answer("q1-a1"),
          answer("q1-a2"),
        ]),
      ).toBe(0);
    });
  });

  describe("given a question with no scale", () => {
    it("returns 0 for the same answer", () => {
      expect(
        getAnswerDistance(choice, answer("q2-a2"), [answer("q2-a2")]),
      ).toBe(0);
    });

    it("returns the distance of a different answer", () => {
      expect(
        getAnswerDistance(choice, answer("q2-a1"), [answer("q2-a3")]),
      ).toBe(UNSCALED_ANSWER_DISTANCE);
    });

    it("returns 0 when one of several answers of an orientation is the same", () => {
      expect(
        getAnswerDistance(choice, answer("q2-a1"), [
          answer("q2-a3"),
          answer("q2-a1"),
        ]),
      ).toBe(0);
    });
  });

  describe("given a side with no answer", () => {
    it("returns no distance", () => {
      expect(
        getAnswerDistance(scale, undefined, [answer("q1-a1")]),
      ).toBeUndefined();
      expect(getAnswerDistance(scale, answer("q1-a1"), [])).toBeUndefined();
    });
  });
});
