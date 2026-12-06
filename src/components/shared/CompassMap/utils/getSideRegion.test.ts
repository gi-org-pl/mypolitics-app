import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { OTHER_REGION_FALLBACK_COLOR } from "../CompassMap.constants";
import { getSideRegion } from "./getSideRegion";

const at = (x: number, y: number) => ({ x, y });
const REGION = [at(0.5, 0), at(0, 0.5), at(-0.5, 0)];
const friend = createOrientation("friend", "Rafał", {
  type: "person",
  color: "#00d492",
});

describe("getSideRegion()", () => {
  it("gives the side's region in the side's colour", () => {
    expect(
      getSideRegion({
        orientation: friend,
        position: at(0, 0),
        region: REGION,
      }),
    ).toEqual({ region: REGION, color: "#00d492" });
  });

  it("gives a neutral grey to a side without a usable colour", () => {
    expect(
      getSideRegion({
        orientation: { ...friend, color: "url(javascript:x)" },
        position: at(0, 0),
        region: REGION,
      })?.color,
    ).toBe(OTHER_REGION_FALLBACK_COLOR);
    expect(getSideRegion({ position: at(0, 0), region: REGION })?.color).toBe(
      OTHER_REGION_FALLBACK_COLOR,
    );
  });

  it("gives nothing for a side without a region, or with fewer than 3 points", () => {
    expect(
      getSideRegion({ orientation: friend, position: at(0, 0) }),
    ).toBeNull();
    expect(
      getSideRegion({
        orientation: friend,
        position: at(0, 0),
        region: REGION.slice(0, 2),
      }),
    ).toBeNull();
  });
});
