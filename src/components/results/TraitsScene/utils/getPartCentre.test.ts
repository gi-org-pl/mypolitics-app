import { describe, expect, it } from "vitest";

import { getPartCentre } from "./getPartCentre";

describe("getPartCentre()", () => {
  describe("given the parts of a ring of three", () => {
    it("goes clockwise from the top: right, bottom, left", () => {
      expect([0, 1, 2].map((place) => getPartCentre(place, 3))).toEqual([
        { left: "89.0%", top: "27.5%" },
        { left: "50.0%", top: "95.0%" },
        { left: "11.0%", top: "27.5%" },
      ]);
    });
  });
});
