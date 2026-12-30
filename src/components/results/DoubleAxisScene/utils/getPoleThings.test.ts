import { describe, expect, it } from "vitest";

import { SCENE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";

import { getPoleThings } from "./getPoleThings";

describe("getPoleThings()", () => {
  describe("given an axis", () => {
    it("returns its sides in the order of the bar, each with its mark", () => {
      expect(
        getPoleThings(SCENE_AXIS.axis, { start: "Lewa", end: "Prawa" }),
      ).toMatchObject([
        { id: "start", name: "Lewa", color: "#b57459" },
        { id: "end", name: "Prawa", color: "#1976be" },
      ]);
    });
  });
});
