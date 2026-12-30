import { describe, expect, it } from "vitest";

import { getSwipeVelocity } from "./getSwipeVelocity";

describe("getSwipeVelocity()", () => {
  it("is the speed of the last moments, not of the whole way", () => {
    const samples = [
      { x: 0, y: 0, time: 0 },
      { x: 10, y: 0, time: 400 },
      { x: 60, y: -20, time: 450 },
      { x: 110, y: -40, time: 500 },
    ];

    expect(getSwipeVelocity(samples, 505)).toEqual({ x: 1000, y: -400 });
  });

  it("is not ruled by a last move that is a few pixels long", () => {
    const samples = [
      { x: 0, y: 0, time: 0 },
      { x: 53, y: 0, time: 98 },
      { x: 60, y: 0, time: 150 },
    ];

    expect(getSwipeVelocity(samples, 178).x).toBeCloseTo(400);
  });

  it.each([
    [
      "has rested",
      [
        { x: 0, y: 0, time: 0 },
        { x: 90, y: 0, time: 100 },
      ],
      300,
    ],
    ["has not moved", [{ x: 0, y: 0, time: 0 }], 10],
    ["is not known", [], 10],
  ])("is none for a finger that %s", (_, samples, now) => {
    expect(getSwipeVelocity(samples, now)).toEqual({ x: 0, y: 0 });
  });
});
