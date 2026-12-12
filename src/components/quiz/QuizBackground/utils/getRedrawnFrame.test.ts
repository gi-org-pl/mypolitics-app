import { describe, expect, it } from "vitest";

import { getRedrawnFrame } from "./getRedrawnFrame";

const SAFE = { x: 100, y: 80, width: 400, height: 120 };
const DRAWN = { width: 1440, height: 1000, safe: SAFE };

describe("getRedrawnFrame()", () => {
  describe("given a band that grew taller than its picture", () => {
    it("draws a picture taller than the band, rounded up", () => {
      expect(
        getRedrawnFrame(DRAWN, { width: 1440, height: 1101, safe: SAFE }),
      ).toEqual({ width: 1440, height: 1322, safe: SAFE });
    });
  });

  describe("given a band that settled much shorter", () => {
    it("draws for the band's exact size", () => {
      const measured = { ...DRAWN, height: 600 };

      expect(getRedrawnFrame(DRAWN, measured)).toBe(measured);
    });
  });

  describe("given a band of another width", () => {
    it.each([1100, 900])(
      "draws for the band's exact size at a height of %i",
      (height) => {
        const measured = { width: 1280, height, safe: SAFE };

        expect(getRedrawnFrame(DRAWN, measured)).toBe(measured);
      },
    );
  });
});
