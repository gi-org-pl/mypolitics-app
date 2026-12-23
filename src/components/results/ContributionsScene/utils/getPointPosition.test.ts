import { describe, expect, it } from "vitest";

import { getPointPosition } from "./getPointPosition";

describe("getPointPosition", () => {
  it("gives the quadrant and the level of a point far from the centre", () => {
    const position = getPointPosition({ x: -0.9, y: 0.9 });

    expect(position).toMatchObject({ quadrant: "topLeft", level: "extreme" });
    expect(position?.x).toBeCloseTo(-0.9);
    expect(position?.y).toBeCloseTo(0.9);
  });

  it("gives the centre of the map its own level", () => {
    expect(getPointPosition({ x: 0, y: 0 })).toMatchObject({
      level: "centre",
      r: 0,
    });
  });
});
