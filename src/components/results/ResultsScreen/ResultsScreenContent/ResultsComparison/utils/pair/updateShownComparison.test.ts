import { describe, expect, it } from "vitest";

import {
  choosingFriend,
  groupComparison,
  moduleTaker,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
} from "../../ResultsComparison.types";
import { chooseComparisonView } from "../transitions/chooseComparisonView";
import { openPair } from "./openPair";
import { updateShownComparison } from "./updateShownComparison";

const toQuestions = (state: Parameters<typeof chooseComparisonView>[0]) =>
  chooseComparisonView(state, ComparisonView.Questions);

describe("updateShownComparison()", () => {
  describe("given no open pair", () => {
    it("changes the comparison itself", () => {
      expect(
        (updateShownComparison(groupComparison, toQuestions) as ComparingState)
          .view,
      ).toBe(ComparisonView.Questions);
      expect(updateShownComparison(choosingFriend, toQuestions)).toBe(
        choosingFriend,
      );
    });
  });

  describe("given an open pair", () => {
    const opened = openPair(
      groupComparison,
      1,
      2,
      moduleTaker,
    ) as ComparingState;

    it("changes the pair, and leaves the group as it was", () => {
      const state = updateShownComparison(
        opened,
        toQuestions,
      ) as ComparingState;

      expect(state.pair?.comparison.view).toBe(ComparisonView.Questions);
      expect(state.view).toBe(opened.view);
    });

    it("changes nothing when the pair does not take the change", () => {
      expect(updateShownComparison(opened, (shown) => shown)).toBe(opened);
    });
  });
});
