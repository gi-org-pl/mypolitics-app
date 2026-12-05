import { describe, expect, it } from "vitest";

import { toCircle } from "./toCircle";

describe("toCircle()", () => {
  describe("given a centre, a radius and a fill", () => {
    it("returns a rounded circle element in that colour", () => {
      expect(
        toCircle({ x: 10.04, y: 20.06, r: 5.56 }, { fill: "#aabbcc" }),
      ).toEqual({
        element: "circle",
        attributes: { cx: 10, cy: 20.1, r: 5.6, fill: "#aabbcc" },
        color: "#aabbcc",
      });
    });
  });

  describe("given a line paint", () => {
    it("returns a ring", () => {
      const ring = toCircle(
        { x: 0, y: 0, r: 50 },
        { stroke: "#aabbcc", width: 4 },
      );

      expect(ring.attributes).toMatchObject({
        fill: "none",
        stroke: "#aabbcc",
        strokeWidth: 4,
      });
    });
  });
});
