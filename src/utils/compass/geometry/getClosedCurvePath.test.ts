import { describe, expect, it } from "vitest";

import { getClosedCurvePath } from "./getClosedCurvePath";

const at = (x: number, y: number) => ({ x, y });

// A diamond in a drawing of 100 by 100.
const DIAMOND = [at(75, 50), at(50, 25), at(25, 50), at(50, 75)];

describe("getClosedCurvePath()", () => {
  describe("given 3 or more points", () => {
    const path = getClosedCurvePath(DIAMOND);

    it("starts at the first point and is one closed curve with a segment per point", () => {
      expect(path).toMatch(/^M75 50C/);
      expect(path.match(/C/g)).toHaveLength(DIAMOND.length);
      expect(path.endsWith("Z")).toBe(true);
    });

    it("passes through every point and ends where it started", () => {
      expect(path).toContain(" 50 25C");
      expect(path).toContain(" 25 50C");
      expect(path).toContain(" 50 75C");
      expect(path).toMatch(/ 75 50Z$/);
    });

    it("leaves a point along the line between its neighbours", () => {
      const [, firstHandle] = path.match(/^M75 50C([\d.]+ [\d.]+)/) ?? [];

      expect(firstHandle).toBe("75 41.67");
    });
  });

  describe("given fewer than 3 points", () => {
    it.each([
      [[]],
      [[at(0, 0)]],
      [[at(0, 0), at(5, 5)]],
    ])("draws nothing for %j", (points) => {
      expect(getClosedCurvePath(points)).toBe("");
    });
  });
});
