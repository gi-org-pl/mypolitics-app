import { describe, expect, it } from "vitest";

import { clampPoint } from "./clampPoint";

const bounds = { left: 0, top: 0, right: 300, bottom: 200 };

describe("clampPoint()", () => {
  describe("given a point inside the box", () => {
    it("returns the point", () => {
      expect(clampPoint({ x: 10, y: 20 }, bounds)).toEqual({ x: 10, y: 20 });
    });
  });

  describe("given a point outside the box", () => {
    it("returns the nearest point on its edge", () => {
      expect(clampPoint({ x: -5, y: 250 }, bounds)).toEqual({ x: 0, y: 200 });
      expect(clampPoint({ x: 320, y: -1 }, bounds)).toEqual({ x: 300, y: 0 });
    });
  });

  describe("given no box", () => {
    it("returns the point", () => {
      expect(clampPoint({ x: -5, y: 250 })).toEqual({ x: -5, y: 250 });
    });
  });
});
