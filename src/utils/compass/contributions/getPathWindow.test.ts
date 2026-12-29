import { describe, expect, it } from "vitest";

import type { CompassPlanePoint, CompassZoomWindow } from "@/types/results";

import { getPathWindow } from "./getPathWindow";
import {
  RESULT_ARROWS,
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
} from "./resolvedContributions.fixtures";

const [FIRST, , SECOND] = RESULT_ARROWS;

// Clearly to the right, then further back to the left.
const WITH_TURN = {
  arrows: [
    { ...FIRST, from: { x: 0, y: 0 }, to: { x: 0.5, y: 0.2 } },
    { ...SECOND, from: { x: 0.5, y: 0.2 }, to: { x: -0.1, y: 0 } },
  ],
  position: { x: -0.1, y: 0 },
};

const isInside = (
  { x, y }: CompassPlanePoint,
  { centre, half }: CompassZoomWindow,
) => Math.abs(x - centre.x) <= half && Math.abs(y - centre.y) <= half;

describe("getPathWindow()", () => {
  it.each([
    ["the start", { x: 0, y: 0 }],
    ["the turn", { x: 0.5, y: 0.2 }],
    ["the result", { x: -0.1, y: 0 }],
    ["the end without the first category", { x: -0.6, y: -0.2 }],
  ])("holds %s", (_, point) => {
    expect(isInside(point, getPathWindow(WITH_TURN))).toBe(true);
  });

  it("holds the region of the result", () => {
    const zoomWindow = getPathWindow(RESULT_CONTRIBUTIONS, RESULT_REGION);

    expect(RESULT_REGION.every((point) => isInside(point, zoomWindow))).toBe(
      true,
    );
  });
});
