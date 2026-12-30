import { describe, expect, it } from "vitest";

import { getPointedDay } from "./getPointedDay";

const PLOT = { left: 100, width: 900 };

describe("getPointedDay()", () => {
  it.each([
    [100, 0],
    [115, 1],
    [999, 89],
    [40, 0],
    [1200, 89],
  ])("reads the place %i as the day %i", (x, day) => {
    expect(getPointedDay(x, PLOT, 90)).toBe(day);
  });
});
