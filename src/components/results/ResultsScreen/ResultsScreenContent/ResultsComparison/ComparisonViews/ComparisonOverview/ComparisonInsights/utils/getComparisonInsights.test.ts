import { describe, expect, it } from "vitest";

import {
  friendComparison,
  groupComparison,
  moduleTaker,
  orientationComparison,
} from "../../../../ResultsComparison.fixtures";
import { getComparisonInsights } from "./getComparisonInsights";

const insightsOf = (comparison: typeof friendComparison) =>
  getComparisonInsights(moduleTaker.survey, moduleTaker.result, comparison);

describe("getComparisonInsights()", () => {
  describe("given a friend", () => {
    const { agree, differ } = insightsOf(friendComparison);

    it("picks questions on each side, out of those both answered", () => {
      // Of the four questions both answered, they chose the same answer of
      // one and other answers of three.
      expect(agree.count).toBe(1);
      expect(differ.count).toBe(3);
      expect(agree.questions[0].answers).toEqual([
        expect.objectContaining({ people: [0, 1] }),
      ]);
    });

    it("picks orientations with both values", () => {
      expect(
        agree.orientations.every(({ values }) => values.length === 2),
      ).toBe(true);
    });
  });

  describe("given a group", () => {
    it("gives every orientation the value of each of the three", () => {
      const { differ } = insightsOf(groupComparison);

      expect(
        differ.orientations.every(({ values }) => values.length === 3),
      ).toBe(true);
    });
  });

  describe("given an orientation", () => {
    it("compares the answers the orientation stands for", () => {
      const { agree, differ } = insightsOf(orientationComparison);

      expect(agree.count + differ.count).toBeGreaterThan(0);
    });
  });
});
