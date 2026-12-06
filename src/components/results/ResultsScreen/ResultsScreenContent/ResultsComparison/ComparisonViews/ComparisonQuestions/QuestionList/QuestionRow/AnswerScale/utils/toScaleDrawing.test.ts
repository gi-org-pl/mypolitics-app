import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { toScaleDrawing } from "./toScaleDrawing";

const question = createSurveyQuestion("q1", [
  "Zdecydowanie za",
  "Częściowo za",
  "Częściowo przeciw",
  "Zdecydowanie przeciw",
]);
const [stronglyAgree, agree, disagree, stronglyDisagree] =
  question.possibleAnswers;

describe("toScaleDrawing()", () => {
  describe("given two people", () => {
    it("puts each on the stop of their answer, and draws the gap between them", () => {
      expect(toScaleDrawing(question, [[agree], [stronglyDisagree]])).toEqual({
        stops: [
          { position: 0, answer: stronglyAgree, people: [] },
          { position: 1, answer: agree, people: [0] },
          { position: 2, answer: disagree, people: [] },
          { position: 3, answer: stronglyDisagree, people: [1] },
        ],
        gap: { from: 1, to: 3 },
        band: undefined,
      });
    });
  });

  describe("given the same answer", () => {
    it("puts both on one stop, with no gap", () => {
      const drawing = toScaleDrawing(question, [[agree], [agree]]);

      expect(drawing.stops[1].people).toEqual([0, 1]);
      expect(drawing.gap).toBeUndefined();
    });
  });

  describe("given an orientation with several answers", () => {
    it("draws a band over them, and the gap to the nearest", () => {
      const drawing = toScaleDrawing(question, [
        [stronglyDisagree],
        [stronglyAgree, agree],
      ]);

      expect(drawing.band).toEqual({ from: 0, to: 1 });
      expect(drawing.gap).toEqual({ from: 1, to: 3 });
    });
  });

  describe("given a group", () => {
    it("puts everyone on the scale, the gap to the nearest of the others", () => {
      const drawing = toScaleDrawing(question, [
        [disagree],
        [stronglyAgree],
        [stronglyDisagree],
      ]);

      expect(drawing.stops.map(({ people }) => people)).toEqual([
        [1],
        [],
        [0],
        [2],
      ]);
      expect(drawing.gap).toEqual({ from: 2, to: 3 });
    });
  });

  describe("given a taker with no answer", () => {
    it("draws no gap", () => {
      expect(toScaleDrawing(question, [[], [agree]]).gap).toBeUndefined();
    });
  });
});
