import { describe, expect, it } from "vitest";
import { FRIEND } from "@/utils/result-modules/modulesComparison.fixtures";
import { findFriendModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { toDoubleAxisComparison } from "./toDoubleAxisComparison";

const other = findFriendModule("double_axis");

describe("toDoubleAxisComparison()", () => {
  describe("given the double axis of the other result", () => {
    it("hands the values of the other side at both ends of the axis", () => {
      expect(other.axis.start.value).toBe(0);
      expect(other.axis.end.value).toBe(100);
      expect(toDoubleAxisComparison(other, FRIEND)).toEqual({
        orientation: FRIEND,
        value: 0,
        endValue: 100,
      });
    });
  });

  describe("given an other result with no start-side value", () => {
    it("hands nothing", () => {
      const { start } = other.axis;

      expect(
        toDoubleAxisComparison(
          {
            ...other,
            axis: { ...other.axis, start: { orientation: start.orientation } },
          },
          FRIEND,
        ),
      ).toBeUndefined();
    });
  });
});
