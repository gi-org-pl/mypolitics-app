import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";

import {
  coveredOrientation,
  friendComparison,
  moduleOrientations,
  moduleTaker,
  orientationComparison,
  partialOrientation,
} from "../../ResultsComparison.fixtures";
import {
  type ComparisonState,
  ComparisonView,
} from "../../ResultsComparison.types";
import { toComparingState } from "../toComparingState";
import { switchComparisonOrientation } from "./switchComparisonOrientation";

const toSwitch = (
  state: ComparisonState = orientationComparison,
  id = coveredOrientation.id,
) => switchComparisonOrientation(state, id, moduleOrientations, moduleTaker);

const covered = toComparingState(
  { mode: ComparisonMode.Orientation, orientation: coveredOrientation },
  moduleTaker,
);

describe("switchComparisonOrientation()", () => {
  describe("given a running comparison with an orientation", () => {
    it("compares with the other orientation at once, keeping the questions view shown", () => {
      expect(toSwitch()).toEqual({
        ...covered,
        view: ComparisonView.Questions,
      });
    });

    it("keeps the view shown when the new comparison has it", () => {
      expect(
        toSwitch(
          { ...covered, view: ComparisonView.Questions },
          partialOrientation.id,
        ),
      ).toMatchObject({ view: ComparisonView.Questions });
    });
  });

  describe("given an orientation that is not offered", () => {
    it("changes nothing", () => {
      expect(toSwitch(orientationComparison, "secret")).toBe(
        orientationComparison,
      );
    });
  });

  describe("given a comparison with a friend", () => {
    it("changes nothing", () => {
      expect(toSwitch(friendComparison)).toBe(friendComparison);
    });
  });
});
