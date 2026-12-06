import { describe, expect, it } from "vitest";

import { getPillTravel } from "./getPillTravel";

describe("getPillTravel()", () => {
  describe("given the card, the pill of the pool and the slot", () => {
    it("starts over the pill, against the card, and ends a little in from the slot's corner", () => {
      expect(
        getPillTravel(
          { left: 100, top: 50 },
          { left: 124, top: 74 },
          { left: 316, top: 98 },
        ),
      ).toEqual({ left: 24, top: 24, x: 204, y: 30 });
    });
  });

  describe("given a slot below the pool, as on a phone", () => {
    it("goes down", () => {
      expect(
        getPillTravel(
          { left: 0, top: 0 },
          { left: 16, top: 16 },
          { left: 16, top: 160 },
        ),
      ).toEqual({ left: 16, top: 16, x: 12, y: 150 });
    });
  });
});
