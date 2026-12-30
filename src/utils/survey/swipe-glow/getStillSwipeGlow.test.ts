import { describe, expect, it } from "vitest";

import { getStillSwipeGlow } from "./getStillSwipeGlow";

describe("getStillSwipeGlow()", () => {
  it("only gets denser", () => {
    const { density, ...shape } = getStillSwipeGlow("left", 0.2);

    expect(density).toBe(0.2);
    expect(getStillSwipeGlow("left", 1)).toEqual({ ...shape, density: 1 });
    expect(shape).toMatchObject({ direction: "left", place: 0.5, drift: 0 });
  });
});
