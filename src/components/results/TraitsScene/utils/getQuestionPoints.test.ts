import { describe, expect, it } from "vitest";

import { getQuestionPoints } from "./getQuestionPoints";

describe("getQuestionPoints()", () => {
  describe("given no answers", () => {
    it("is full for a trait the person has, and one short for another", () => {
      expect(getQuestionPoints(true, [])).toEqual([2, 2, 2]);
      expect(getQuestionPoints(false, [])).toEqual([0, 2, 2]);
    });
  });

  describe("given more answers than questions", () => {
    it("keeps the last one to each question", () => {
      expect(getQuestionPoints(true, [1, 3])).toEqual([1, 0, 2]);
      expect(getQuestionPoints(true, [1, 3, 0, 0])).toEqual([2, 0, 2]);
    });
  });
});
