import { describe, expect, it } from "vitest";

import { answerValues } from "./answerValues";

const OWN = { start: 40, end: 70 };

describe("answerValues", () => {
  describe("given no answer", () => {
    it("is the result", () => {
      expect(answerValues(OWN, [])).toEqual(OWN);
    });
  });

  describe("given answers to statements that take turns", () => {
    it("counts each side from its own statements alone", () => {
      expect(answerValues(OWN, [0])).toEqual({ start: 60, end: 70 });
      expect(answerValues(OWN, [0, 3])).toEqual({ start: 60, end: 47 });
      expect(answerValues(OWN, [0, 0, 1])).toEqual({ start: 58, end: 80 });
    });
  });
});
