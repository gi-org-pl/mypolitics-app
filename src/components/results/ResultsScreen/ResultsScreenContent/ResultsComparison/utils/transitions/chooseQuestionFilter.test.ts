import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import {
  choosingFriend,
  friendComparison,
} from "../../ResultsComparison.fixtures";
import type { ComparingState } from "../../ResultsComparison.types";
import { chooseQuestionFilter } from "./chooseQuestionFilter";

describe("chooseQuestionFilter()", () => {
  describe("given a running comparison", () => {
    it("lists the questions of the filter", () => {
      expect(
        (
          chooseQuestionFilter(
            friendComparison,
            DifferenceFilter.Agreement,
          ) as ComparingState
        ).questionFilter,
      ).toBe(DifferenceFilter.Agreement);
    });
  });

  describe("given no running comparison", () => {
    it("changes nothing", () => {
      expect(chooseQuestionFilter(choosingFriend, DifferenceFilter.All)).toBe(
        choosingFriend,
      );
    });
  });
});
