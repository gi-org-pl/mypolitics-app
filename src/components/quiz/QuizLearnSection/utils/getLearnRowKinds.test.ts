import { describe, expect, it } from "vitest";

import type { ResultModuleType } from "@/types/results";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { getLearnRowKinds } from "./getLearnRowKinds";

const withModules = (...types: ResultModuleType[]) => ({
  resultModules: types.map((type, index) =>
    createResultModule(`m${index}`, type),
  ),
});

describe("getLearnRowKinds()", () => {
  describe("given the identity quiz", () => {
    it("has the map, the identity and the comparison, in that order", () => {
      expect(
        getLearnRowKinds(
          withModules(
            "header",
            "multi_axis",
            "archetype",
            "nolan_chart",
            "horizontal_bar",
          ),
        ),
      ).toEqual(["map", "identity", "comparison"]);
    });
  });

  describe("given a ranking-only quiz", () => {
    it("has the ranking and the comparison", () => {
      expect(getLearnRowKinds(withModules("header", "horizontal_bar"))).toEqual(
        ["ranking", "comparison"],
      );
    });
  });

  describe("given a quiz with neither", () => {
    it("has the comparison alone", () => {
      expect(getLearnRowKinds(withModules("multi_axis"))).toEqual([
        "comparison",
      ]);
    });
  });
});
