import { describe, expect, it } from "vitest";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";
import type { ResolvedModule } from "@/types/results";

import { getLearnMapQuadrants } from "./getLearnMapQuadrants";

describe("getLearnMapQuadrants()", () => {
  describe("given a compass with colours of its own", () => {
    it("keeps them, and the defaults where it sets none", () => {
      const module = {
        type: "nolan_chart",
        colors: { topLeft: "#e54c3c" },
      } as unknown as Extract<ResolvedModule, { type: "nolan_chart" }>;

      expect(getLearnMapQuadrants(module)).toEqual({
        topLeft: { color: "#e54c3c" },
        topRight: DEFAULT_COMPASS_QUADRANTS.topRight,
        bottomLeft: DEFAULT_COMPASS_QUADRANTS.bottomLeft,
        bottomRight: DEFAULT_COMPASS_QUADRANTS.bottomRight,
      });
    });
  });

  describe("given no compass", () => {
    it("returns the default compass colours", () => {
      expect(getLearnMapQuadrants()).toEqual(DEFAULT_COMPASS_QUADRANTS);
    });
  });
});
