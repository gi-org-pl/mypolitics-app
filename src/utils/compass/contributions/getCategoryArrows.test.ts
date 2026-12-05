import { describe, expect, it } from "vitest";

import { createDoneQuestions } from "@/utils/vitest/survey/createDoneQuestions";

import { blockQuiz, createStep, START } from "./contributions.fixtures";
import { getCategoryArrows } from "./getCategoryArrows";
import { getContributionPath } from "./getContributionPath";

describe("getCategoryArrows()", () => {
  describe("given a quiz whose categories come in blocks", () => {
    const path =
      getContributionPath(
        blockQuiz,
        createDoneQuestions(blockQuiz, ["q1-a1", "q2-a1", "q3-a2", "q4-a1"]),
        [],
      ) ?? [];
    const [first, second, third] = getCategoryArrows(path);

    it("draws an arrow over each category's stretch of the path", () => {
      expect(first).toMatchObject({
        categoryId: "a",
        kind: "arrow",
        number: 1,
        from: { x: 0, y: 0 },
        to: { x: 0.5, y: 1 },
        firstQuestionNumber: 1,
        lastQuestionNumber: 2,
      });
      expect(second).toMatchObject({
        categoryId: "b",
        kind: "arrow",
        number: 2,
        from: { x: 0.5, y: 1 },
        to: { x: 0, y: 1 },
      });
    });

    it("names the move along each axis by its size and its pole", () => {
      expect(first.horizontal).toEqual({ size: "clearly", towards: "end" });
      expect(first.vertical).toEqual({ size: "clearly", towards: "end" });
      expect(second.horizontal).toEqual({ size: "clearly", towards: "start" });
      expect(second.vertical).toBeNull();
    });

    it("marks a category of no compass question and gives it no number", () => {
      expect(third).toMatchObject({
        categoryId: "c",
        kind: "none",
        number: null,
      });
    });
  });

  describe("given small moves", () => {
    const path = [
      START,
      createStep(1, { x: 0.05, y: 0 }, { categoryId: "a" }),
      createStep(2, { x: 0.01, y: 0.005 }, { categoryId: "b" }),
      createStep(3, { x: 0, y: -0.1 }, { categoryId: "c" }),
    ];
    const [slight, minor, clear] = getCategoryArrows(path);

    it("calls a move below 0.08 slight", () => {
      expect(slight.horizontal).toEqual({ size: "slightly", towards: "end" });
    });

    it("gives a category that moved less than 0.02 no arrow", () => {
      expect(minor).toMatchObject({ kind: "minor", number: null });
      expect(minor.horizontal).toBeNull();
    });

    it("numbers the arrows without the categories that have none", () => {
      expect(clear).toMatchObject({ kind: "arrow", number: 2 });
      expect(clear.vertical).toEqual({ size: "clearly", towards: "start" });
    });
  });

  describe("given a quiz that mixes its categories", () => {
    it("adds each category's moves and chains the categories to the result", () => {
      const path = [
        START,
        createStep(1, { x: 0.1, y: 0 }, { categoryId: "a" }),
        createStep(2, { x: 0, y: 0.2 }, { categoryId: "b" }),
        createStep(3, { x: 0.1, y: 0 }, { categoryId: "a" }),
      ];
      const [first, second] = getCategoryArrows(path);

      expect(first.to.x).toBeCloseTo(0.2, 12);
      expect(first.to.y).toBe(0);
      expect(second.from).toEqual(first.to);
      expect(second.to.y).toBeCloseTo(0.2, 12);
      expect(first.lastQuestionNumber).toBe(3);
    });
  });

  describe("given questions without a category", () => {
    it("leaves them out", () => {
      expect(
        getCategoryArrows([START, createStep(1, { x: 0.3, y: 0 })]),
      ).toEqual([]);
    });
  });
});
