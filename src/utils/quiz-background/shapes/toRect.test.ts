import { describe, expect, it } from "vitest";

import { toRect } from "./toRect";

describe("toRect()", () => {
  describe("given a box and a fill", () => {
    it("returns a rounded rect element in that colour", () => {
      expect(
        toRect(
          { x: 1.01, y: 2, width: 30.26, height: 10, rx: 5 },
          { fill: "#aabbcc" },
        ),
      ).toEqual({
        element: "rect",
        attributes: {
          x: 1,
          y: 2,
          width: 30.3,
          height: 10,
          rx: 5,
          fill: "#aabbcc",
        },
        color: "#aabbcc",
      });
    });
  });

  describe("given a line paint", () => {
    it("returns an outlined box", () => {
      expect(
        toRect(
          { x: 0, y: 0, width: 10, height: 10, rx: 3 },
          { stroke: "#aabbcc", width: 2 },
        ).attributes,
      ).toMatchObject({ fill: "none", stroke: "#aabbcc" });
    });
  });
});
