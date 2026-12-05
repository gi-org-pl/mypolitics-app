import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import {
  choosingFriend,
  friendComparison,
} from "../../ResultsComparison.fixtures";
import { ComparisonView } from "../../ResultsComparison.types";
import { showComparisonQuestions } from "./showComparisonQuestions";

describe("showComparisonQuestions()", () => {
  describe("given a running comparison", () => {
    it("shows its questions, with the filter", () => {
      expect(
        showComparisonQuestions(friendComparison, DifferenceFilter.Difference),
      ).toEqual({
        ...friendComparison,
        view: ComparisonView.Questions,
        questionFilter: DifferenceFilter.Difference,
      });
    });
  });

  describe("given no running comparison", () => {
    it("changes nothing", () => {
      expect(
        showComparisonQuestions(choosingFriend, DifferenceFilter.Agreement),
      ).toBe(choosingFriend);
    });
  });
});
