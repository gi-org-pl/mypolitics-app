import { describe, expect, it } from "vitest";

import { placeMarkerRun } from "./placeMarkerRun";

describe("placeMarkerRun()", () => {
  describe("given a run in the middle of the track", () => {
    it("centres it on the mean of the values", () => {
      // Three markers 24 apart span 48; their mean is 100.
      expect(placeMarkerRun([90, 100, 110], 24, 0, 300)).toBe(76);
    });
  });

  describe("given a run that would start before the track", () => {
    it("starts it at the start of the track", () => {
      expect(placeMarkerRun([0, 5], 24, 0, 300)).toBe(0);
    });
  });

  describe("given a run that would end after the track", () => {
    it("ends it at the end of the track", () => {
      expect(placeMarkerRun([300, 300], 24, 0, 300)).toBe(276);
    });
  });

  describe("given a run longer than the track", () => {
    it("starts it at the start of the track", () => {
      expect(placeMarkerRun([10, 10, 10], 24, 0, 30)).toBe(0);
    });
  });
});
