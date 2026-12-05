import { describe, expect, it } from "vitest";

import { Agreement } from "@/types/comparison";

import { getComparisonCounts } from "./getComparisonCounts";

const answer = { id: "a1", text: "Za", weight: 1, orientationIds: [] };

describe("getComparisonCounts()", () => {
  describe("given the questions of a comparison", () => {
    it("counts them by how the two sides stand, and those the other side answered", () => {
      expect(
        getComparisonCounts([
          { agreement: Agreement.Agree, otherAnswers: [answer] },
          { agreement: Agreement.Agree, otherAnswers: [answer] },
          { agreement: Agreement.Disagree, otherAnswers: [answer] },
          { agreement: Agreement.Neither, otherAnswers: [answer] },
          { agreement: Agreement.Neither, otherAnswers: [] },
        ]),
      ).toEqual({
        agreements: {
          [Agreement.Agree]: 2,
          [Agreement.Disagree]: 1,
          [Agreement.Neither]: 2,
        },
        answered: 4,
        total: 5,
      });
    });
  });

  describe("given no question", () => {
    it("counts nothing", () => {
      expect(getComparisonCounts([])).toEqual({
        agreements: {
          [Agreement.Agree]: 0,
          [Agreement.Disagree]: 0,
          [Agreement.Neither]: 0,
        },
        answered: 0,
        total: 0,
      });
    });
  });
});
