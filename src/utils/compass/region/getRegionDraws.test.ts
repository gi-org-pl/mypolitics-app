import { describe, expect, it } from "vitest";

import { COMPASS_REGION_DRAWS } from "@/constants/results";
import { compassQuiz } from "@/utils/running-state/getRunningState.fixtures";
import { createDoneQuestions } from "@/utils/vitest/survey/createDoneQuestions";

import { getChoiceContributions } from "./getChoiceContributions";
import { getRegionDraws } from "./getRegionDraws";

const contributionsOf = (answerIds: (string | undefined)[]) =>
  getChoiceContributions(
    compassQuiz,
    createDoneQuestions(compassQuiz, answerIds),
    [],
  ) ?? [];

const ALL_TOP_RIGHT = contributionsOf([
  "q1-a1",
  "q2-a1",
  "q3-a1",
  "q4-a1",
  "q5-a1",
]);
const ALL_SKIPPED = contributionsOf([
  undefined,
  undefined,
  undefined,
  undefined,
  undefined,
]);

describe("getRegionDraws()", () => {
  describe("given answers that all go to one corner", () => {
    const draws = getRegionDraws(ALL_TOP_RIGHT, "seed");

    it("gives one position per draw", () => {
      expect(draws).toHaveLength(COMPASS_REGION_DRAWS);
    });

    it("puts every draw in that corner", () => {
      expect(draws.every(({ x, y }) => x === 1 && y === 1)).toBe(true);
    });
  });

  describe("given only skipped questions", () => {
    const draws = getRegionDraws(ALL_SKIPPED, "seed");

    it("draws an answer for each skip, so the draws spread", () => {
      expect(
        new Set(draws.map(({ x, y }) => `${x}:${y}`)).size,
      ).toBeGreaterThan(1);
    });

    it("keeps every draw on the map", () => {
      expect(
        draws.every(({ x, y }) => Math.abs(x) <= 1 && Math.abs(y) <= 1),
      ).toBe(true);
    });
  });

  describe("given the same seed twice", () => {
    it("gives the same draws", () => {
      expect(getRegionDraws(ALL_SKIPPED, "seed")).toEqual(
        getRegionDraws(ALL_SKIPPED, "seed"),
      );
    });
  });

  describe("given another seed", () => {
    it("gives other draws", () => {
      expect(getRegionDraws(ALL_SKIPPED, "another")).not.toEqual(
        getRegionDraws(ALL_SKIPPED, "seed"),
      );
    });
  });

  describe("given a number of draws", () => {
    it("makes that many", () => {
      expect(getRegionDraws(ALL_TOP_RIGHT, "seed", 7)).toHaveLength(7);
    });
  });

  describe("given no questions", () => {
    it("gives no position", () => {
      expect(getRegionDraws([], "seed", 10)).toEqual([]);
    });
  });
});
