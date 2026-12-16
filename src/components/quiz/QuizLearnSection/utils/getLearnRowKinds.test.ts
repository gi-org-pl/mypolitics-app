import { describe, expect, it } from "vitest";

import type { ResultModuleType } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { getLearnRowKinds } from "./getLearnRowKinds";

const orientations = [createOrientation("identity", "Tożsamość")];

const withModules = (...types: ResultModuleType[]) => ({
  orientations,
  resultModules: types.map((type, index) =>
    createResultModule(`m${index}`, type, { orientationIds: ["identity"] }),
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

  describe("given an archetype module that lists nothing a taker can get", () => {
    it("has no identity row", () => {
      expect(
        getLearnRowKinds({
          orientations,
          resultModules: [
            createResultModule("m0", "archetype"),
            createResultModule("m1", "horizontal_bar"),
          ],
        }),
      ).toEqual(["ranking", "comparison"]);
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
