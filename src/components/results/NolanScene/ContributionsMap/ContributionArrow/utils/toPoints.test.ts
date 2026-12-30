import { describe, expect, it } from "vitest";

import { toPoints } from "./toPoints";

describe("toPoints()", () => {
  it("writes each point as x,y, separated by spaces", () => {
    expect(
      toPoints([
        { x: 1, y: 2 },
        { x: 3.5, y: 4 },
      ]),
    ).toBe("1,2 3.5,4");
  });

  it("writes nothing for no points", () => {
    expect(toPoints([])).toBe("");
  });
});
