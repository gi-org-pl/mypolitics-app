import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { getArchetypeOrientations } from "./getArchetypeOrientations";

const orientations = [
  createOrientation("rome", "Rzym"),
  createOrientation("sparta", "Sparta"),
  createOrientation("hidden", "Ukryta", { isHidden: true }),
  createOrientation("other", "Inna"),
];

describe("getArchetypeOrientations()", () => {
  describe("given archetype modules", () => {
    it("returns the visible orientations they list, once each, in the quiz's order", () => {
      expect(
        getArchetypeOrientations({
          orientations,
          resultModules: [
            createResultModule("a", "archetype", {
              orientationIds: ["sparta", "hidden"],
            }),
            createResultModule("b", "archetype", {
              orientationIds: ["rome", "sparta"],
            }),
            createResultModule("c", "horizontal_bar", {
              orientationIds: ["other"],
            }),
          ],
        }).map(({ id }) => id),
      ).toEqual(["rome", "sparta"]);
    });
  });

  describe("given no archetype module", () => {
    it("returns nothing", () => {
      expect(
        getArchetypeOrientations({
          orientations,
          resultModules: [
            createResultModule("c", "horizontal_bar", {
              orientationIds: ["other"],
            }),
          ],
        }),
      ).toEqual([]);
    });
  });
});
