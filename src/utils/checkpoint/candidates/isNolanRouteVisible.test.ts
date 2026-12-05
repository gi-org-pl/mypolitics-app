import { describe, expect, it } from "vitest";

import { NOLAN_PATH_MIN_REACH } from "@/constants/checkpoint";
import type { CompassPoint } from "@/types/checkpoint";

import { isNolanRouteVisible } from "./isNolanRouteVisible";

const at = (x: number, y: number): CompassPoint => ({
  x,
  y,
  level: "moderate",
  quadrant: "topLeft",
  done: 1,
});

describe("isNolanRouteVisible()", () => {
  it("is false for an empty route", () => {
    expect(isNolanRouteVisible([])).toBe(false);
  });

  it("is false for a single point", () => {
    expect(isNolanRouteVisible([at(-0.6, 0.5)])).toBe(false);
  });

  it("is false while every point is within the minimum reach of the last one", () => {
    expect(
      isNolanRouteVisible([
        at(-0.6, -0.006),
        at(-0.6, 0.018),
        at(-0.6, 0.061),
        at(-0.6, -0.014),
      ]),
    ).toBe(false);
  });

  it("is true once a point lies at the minimum reach, in any direction", () => {
    expect(isNolanRouteVisible([at(0, NOLAN_PATH_MIN_REACH), at(0, 0)])).toBe(
      true,
    );
    expect(isNolanRouteVisible([at(-NOLAN_PATH_MIN_REACH, 0), at(0, 0)])).toBe(
      true,
    );
    expect(isNolanRouteVisible([at(0.18, 0.18), at(0, 0)])).toBe(true);
  });

  it("is false just short of the minimum reach", () => {
    expect(
      isNolanRouteVisible([at(0, NOLAN_PATH_MIN_REACH - 0.001), at(0, 0)]),
    ).toBe(false);
  });

  it("measures from the last point, so a route that went out and came back shows", () => {
    expect(isNolanRouteVisible([at(0, 0), at(0.5, 0.5), at(0, 0.01)])).toBe(
      true,
    );
  });
});
