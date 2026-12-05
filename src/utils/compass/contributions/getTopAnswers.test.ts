import { describe, expect, it } from "vitest";

import { createStep, START } from "./contributions.fixtures";
import { getTopAnswers } from "./getTopAnswers";

const PATH = [
  START,
  createStep(1, { x: 0.03, y: 0 }),
  createStep(2, { x: -0.09, y: 0 }),
  createStep(3, { x: 0, y: 0.03 }),
  createStep(4, { x: 0.09, y: 0 }),
  createStep(5, { x: 0.03, y: 0 }),
  createStep(6, { x: 0, y: 0 }, { answerId: undefined }),
  createStep(7, { x: 0.03, y: 0 }),
  createStep(8, { x: 0, y: -0.03 }),
];

const numbers = (axis: "horizontal" | "vertical", count?: number) =>
  getTopAnswers(PATH, axis, count).steps.map(
    ({ questionNumber }) => questionNumber,
  );

describe("getTopAnswers()", () => {
  describe("given the horizontal axis", () => {
    it("lists the largest moves whichever way, the earlier first when equal", () => {
      expect(numbers("horizontal")).toEqual([2, 4, 1]);
    });

    it("counts the further answers that moved the axis as much as the last listed", () => {
      expect(getTopAnswers(PATH, "horizontal").tiedCount).toBe(2);
    });
  });

  describe("given the vertical axis", () => {
    it("lists only the answers that moved it", () => {
      expect(numbers("vertical")).toEqual([3, 8]);
      expect(getTopAnswers(PATH, "vertical").tiedCount).toBe(0);
    });
  });

  describe("given another count", () => {
    it("lists that many", () => {
      expect(numbers("horizontal", 1)).toEqual([2]);
      expect(getTopAnswers(PATH, "horizontal", 1).tiedCount).toBe(1);
    });
  });

  describe("given moves equal but for rounding noise", () => {
    it("keeps the order of the quiz", () => {
      const path = [
        START,
        // The later move is larger by rounding noise only.
        createStep(1, { x: 0.3, y: 0 }),
        createStep(2, { x: 0.1 + 0.2, y: 0 }),
      ];

      expect(
        getTopAnswers(path, "horizontal").steps.map(
          ({ questionNumber }) => questionNumber,
        ),
      ).toEqual([1, 2]);
    });
  });

  describe("given a path that moved nothing", () => {
    it("lists nothing", () => {
      expect(
        getTopAnswers([START, createStep(1, { x: 0, y: 0 })], "horizontal"),
      ).toEqual({ steps: [], tiedCount: 0 });
    });
  });
});
