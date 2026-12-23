import { describe, expect, it } from "vitest";

import { getAskedSide } from "./getAskedSide";

describe("getAskedSide", () => {
  it("takes turns, from the side that has less", () => {
    const own = { start: 70, end: 30 };

    expect([0, 1, 2].map((index) => getAskedSide(index, own))).toEqual([
      "end",
      "start",
      "end",
    ]);
  });

  it("begins at the start where both have the same", () => {
    expect(getAskedSide(0, { start: 50, end: 50 })).toBe("start");
  });
});
