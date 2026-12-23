import { describe, expect, it } from "vitest";

import { SHORT_RESULTS_AXES_MAX } from "@/constants/short-results";
import type { ResolvedModule } from "@/types/results";
import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { getShortResultsAxes } from "./getShortResultsAxes";
import { fullShortResults } from "./shortResults.fixtures";

const createModule = (
  id: string,
  start?: number,
  end?: number,
): ResolvedModule => ({
  type: "double_axis",
  id: `module-${id}`,
  position: 0,
  column: "start",
  axis: createAxisPair(id, "Start", "End", start, end),
  marker: false,
});

const getIds = (modules: ResolvedModule[]) =>
  getShortResultsAxes(modules, fullShortResults.position).map(({ id }) => id);

describe("getShortResultsAxes()", () => {
  describe("given modules with axes", () => {
    it("gives them in the order of the result", () => {
      const modules = [createModule("b", 10, 90), createModule("a", 60, 40)];

      expect(getShortResultsAxes(modules).map(({ id }) => id)).toEqual([
        "b",
        "a",
      ]);
    });
  });

  describe("given an axis that two modules draw", () => {
    it("gives it once", () => {
      expect(
        getIds([createModule("a", 1, 2), createModule("a", 1, 2)]),
      ).toEqual(["a"]);
    });
  });

  describe("given an axis of the compass the card draws", () => {
    it("leaves it to the compass", () => {
      expect(
        getIds([createModule("economic", 1, 2), createModule("a", 1, 2)]),
      ).toEqual(["a"]);
    });
  });

  describe("given an axis without a value", () => {
    it("leaves it out, and keeps one with a value on one side", () => {
      expect(
        getIds([createModule("a"), createModule("b", undefined, 40)]),
      ).toEqual(["b"]);
    });
  });

  describe("given more axes than the card holds", () => {
    it("keeps as many as it holds", () => {
      const modules = Array.from(
        { length: SHORT_RESULTS_AXES_MAX + 3 },
        (_, index) => createModule(`axis-${index}`, 50 + index, 50),
      );

      expect(getIds(modules)).toHaveLength(SHORT_RESULTS_AXES_MAX);
    });
  });
});
