import { describe, expect, it } from "vitest";

import { getMovingValues } from "./getMovingValues";

describe("getMovingValues()", () => {
  describe("given how much of the points has come", () => {
    it.each([
      [0, { start: 50, end: 50 }],
      [0.5, { start: 40, end: 60 }],
      [1, { start: 30, end: 70 }],
    ])("goes from the middle to the result: %d", (progress, values) => {
      expect(getMovingValues({ start: 30, end: 70 }, progress)).toEqual(values);
    });
  });
});
