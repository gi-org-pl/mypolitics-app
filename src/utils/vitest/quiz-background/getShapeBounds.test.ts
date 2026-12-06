import { describe, expect, it } from "vitest";

import { getShapeBounds } from "./getShapeBounds";

describe("getShapeBounds()", () => {
  describe("given a disc", () => {
    it("returns the square around it", () => {
      expect(
        getShapeBounds({
          element: "circle",
          attributes: { cx: 10, cy: 20, r: 5, fill: "#000000" },
          color: "#000000",
        }),
      ).toEqual({ x: 5, y: 15, width: 10, height: 10 });
    });
  });

  describe("given an outlined box", () => {
    it("adds half the line width around it", () => {
      expect(
        getShapeBounds({
          element: "rect",
          attributes: { x: 0, y: 0, width: 10, height: 4, strokeWidth: 2 },
          color: "#000000",
        }),
      ).toEqual({ x: -1, y: -1, width: 12, height: 6 });
    });
  });

  describe("given a turned ellipse", () => {
    it("returns the square of its longer radius", () => {
      expect(
        getShapeBounds({
          element: "ellipse",
          attributes: { cx: 0, cy: 0, rx: 8, ry: 4 },
          color: "#000000",
        }),
      ).toEqual({ x: -8, y: -8, width: 16, height: 16 });
    });
  });

  describe("given a path", () => {
    it("returns the box of its points", () => {
      expect(
        getShapeBounds({
          element: "path",
          attributes: { d: "M-2 3 C4 5 6 -1.5 10 2", strokeWidth: 0 },
          color: "#000000",
        }),
      ).toEqual({ x: -2, y: -1.5, width: 12, height: 6.5 });
    });
  });
});
