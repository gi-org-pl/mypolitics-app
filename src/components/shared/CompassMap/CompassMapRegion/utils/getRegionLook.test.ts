import { describe, expect, it } from "vitest";

import {
  OTHER_REGION_CLASS_NAME,
  OTHER_REGION_FILL_OPACITY,
  REGION_CLASS_NAME,
  REGION_OUTLINE_WIDTH,
  REGION_OUTLINED_CLASS_NAME,
} from "../CompassMapRegion.constants";
import { getRegionLook } from "./getRegionLook";

describe("getRegionLook()", () => {
  describe("given the taker's region alone", () => {
    it("fills it like the halo, without an outline", () => {
      expect(getRegionLook(undefined, false)).toEqual({
        className: REGION_CLASS_NAME,
        testId: "nolan-chart-region",
        path: {},
      });
    });
  });

  describe("given the taker's region beside others", () => {
    it("draws it lighter, with a thin outline", () => {
      expect(getRegionLook(undefined, true)).toEqual({
        className: REGION_OUTLINED_CLASS_NAME,
        testId: "nolan-chart-region",
        path: { strokeWidth: REGION_OUTLINE_WIDTH },
      });
    });
  });

  describe("given another person's colour", () => {
    it("fills and outlines it lightly in that colour, outlined or not", () => {
      for (const isOutlined of [false, true]) {
        const look = getRegionLook("#16a34a", isOutlined);

        expect(look.className).toBe(OTHER_REGION_CLASS_NAME);
        expect(look.testId).toBe("nolan-chart-comparison-region");
        expect(look.path).toMatchObject({
          fill: "#16a34a",
          fillOpacity: OTHER_REGION_FILL_OPACITY,
          stroke: "#16a34a",
          strokeWidth: REGION_OUTLINE_WIDTH,
        });
      }
    });
  });
});
