import { describe, expect, it } from "vitest";

import { getMapPosition } from "./getMapPosition";

describe("getMapPosition()", () => {
  describe("given a point", () => {
    it.each([
      [{ x: 0.1, y: 0.1 }, "topRight"],
      [{ x: -0.1, y: 0.1 }, "topLeft"],
      [{ x: -0.1, y: -0.1 }, "bottomLeft"],
      [{ x: 0.1, y: -0.1 }, "bottomRight"],
      [{ x: 0, y: 0 }, "topRight"],
    ] as const)(
      "puts %j in the %s quadrant, at the centre level",
      (point, quadrant) => {
        expect(getMapPosition(point)).toEqual({
          ...point,
          level: "centre",
          quadrant,
        });
      },
    );
  });
});
