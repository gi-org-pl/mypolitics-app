import { describe, expect, it } from "vitest";

import { stepPoint } from "./stepPoint";

describe("stepPoint", () => {
  it("moves along one axis, to two decimal places", () => {
    expect(stepPoint({ x: 0.1, y: 0.333 }, { x: 0.2 })).toEqual({
      x: 0.3,
      y: 0.33,
    });
  });

  it("stays on the map", () => {
    expect(stepPoint({ x: 0.95, y: -0.95 }, { x: 0.2, y: -0.2 })).toEqual({
      x: 1,
      y: -1,
    });
  });
});
