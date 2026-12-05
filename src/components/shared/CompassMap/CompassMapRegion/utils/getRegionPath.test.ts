import { describe, expect, it } from "vitest";

import { getRegionPath } from "./getRegionPath";

const at = (x: number, y: number) => ({ x, y });

// A diamond around the middle of the map.
const DIAMOND = [at(0.5, 0), at(0, 0.5), at(-0.5, 0), at(0, -0.5)];

describe("getRegionPath()", () => {
  describe("given 3 or more points", () => {
    const path = getRegionPath(DIAMOND);

    it("starts at the first point, placed as the dot is", () => {
      // x 0.5 is 75% from the left; y 0 is half way down.
      expect(path).toMatch(/^M75 50C/);
    });

    it("is one closed curve with one segment per point", () => {
      expect(path.match(/C/g)).toHaveLength(DIAMOND.length);
      expect(path.endsWith("Z")).toBe(true);
    });

    it("passes through every point and ends where it started", () => {
      // The y axis of the map points up, so y 0.5 is 25% from the top.
      expect(path).toContain(" 50 25C");
      expect(path).toContain(" 25 50C");
      expect(path).toContain(" 50 75C");
      expect(path).toMatch(/ 75 50Z$/);
    });

    it("bends smoothly: the handles leave a point along the line between its neighbours", () => {
      // At the first point the neighbours are the last and the second, so
      // the first handle moves straight up the map (towards smaller y).
      const [, firstHandle] = path.match(/^M75 50C([\d.]+ [\d.]+)/) ?? [];

      expect(firstHandle).toBe("75 41.67");
    });
  });

  describe("given fewer than 3 points", () => {
    it.each([
      [[]],
      [[at(0, 0)]],
      [[at(0, 0), at(0.5, 0.5)]],
    ])("draws nothing for %j", (points) => {
      expect(getRegionPath(points)).toBe("");
    });
  });
});
