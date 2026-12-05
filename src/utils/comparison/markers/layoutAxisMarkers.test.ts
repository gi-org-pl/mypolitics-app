import { describe, expect, it } from "vitest";

import { layoutAxisMarkers } from "./layoutAxisMarkers";

// Markers of 20 px with a 4 px gap on a 300 px track: centres 24 px apart.
const options = { size: 20, gap: 4, min: 0, max: 300 };

describe("layoutAxisMarkers()", () => {
  describe("given markers far enough apart", () => {
    it("draws them on their values", () => {
      expect(layoutAxisMarkers([50, 200], options)).toEqual([50, 200]);
      expect(layoutAxisMarkers([42], options)).toEqual([42]);
    });
  });

  describe("given two identical values", () => {
    it("draws them side by side, centred on the value", () => {
      expect(layoutAxisMarkers([100, 100], options)).toEqual([88, 112]);
    });
  });

  describe("given two touching values", () => {
    it("pushes them apart around their mean", () => {
      expect(layoutAxisMarkers([100, 110], options)).toEqual([93, 117]);
    });
  });

  describe("given six values in a cluster", () => {
    it("draws them as one run, in the order of their values, centred on their mean", () => {
      expect(
        layoutAxisMarkers([150, 152, 148, 151, 149, 150], options),
      ).toEqual([138, 210, 90, 186, 114, 162]);
    });
  });

  describe("given a run that joins a marker on its value", () => {
    it("merges them into one run", () => {
      expect(layoutAxisMarkers([200, 100, 105], options)).toEqual([
        200, 90.5, 114.5,
      ]);
      // Centred on the mean of 100, 100 and 120.
      const [first, second, third] = layoutAxisMarkers(
        [100, 100, 120],
        options,
      );

      expect(first).toBeCloseTo(82.667);
      expect(second).toBeCloseTo(106.667);
      expect(third).toBeCloseTo(130.667);
    });
  });

  describe("given values at the ends of the track", () => {
    it("keeps every marker inside the track", () => {
      expect(layoutAxisMarkers([300, 295], options)).toEqual([300, 276]);
      expect(layoutAxisMarkers([0, 3, 8], options)).toEqual([0, 24, 48]);
    });

    it("draws a value outside the track at its end", () => {
      expect(layoutAxisMarkers([-20, 340], options)).toEqual([0, 300]);
    });
  });

  describe("given a track too short for all the markers", () => {
    it("shares the track evenly", () => {
      expect(layoutAxisMarkers([0, 0, 0, 0], { ...options, max: 30 })).toEqual([
        0, 10, 20, 30,
      ]);
    });
  });

  describe("given no marker", () => {
    it("draws none", () => {
      expect(layoutAxisMarkers([], options)).toEqual([]);
    });
  });

  describe("given the same values twice", () => {
    it("draws them the same way, without changing the values", () => {
      const values = [150, 152, 148, 151, 149, 150];

      expect(layoutAxisMarkers(values, options)).toEqual(
        layoutAxisMarkers(values, options),
      );
      expect(values).toEqual([150, 152, 148, 151, 149, 150]);
    });
  });
});
