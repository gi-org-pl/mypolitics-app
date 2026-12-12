import { describe, expect, it } from "vitest";

import { getRedrawnFrame } from "./getRedrawnFrame";

const SAFE = { x: 100, y: 80, width: 400, height: 120 };
const DRAWN = { width: 1440, height: 1000, safe: SAFE };

describe("getRedrawnFrame()", () => {
  describe("given a band whose height changed at the same width", () => {
    it("draws a picture taller than the band, rounded up", () => {
      expect(
        getRedrawnFrame(DRAWN, { width: 1440, height: 1101, safe: SAFE }),
      ).toEqual({ width: 1440, height: 1322, safe: SAFE });
    });

    it("leaves room for the band to shrink back without a new picture", () => {
      const frame = getRedrawnFrame(DRAWN, { ...DRAWN, height: 600 });

      expect(frame.height).toBe(720);
    });
  });

  describe("given a band of another width", () => {
    it("draws for the band's exact size", () => {
      const measured = { width: 1280, height: 1100, safe: SAFE };

      expect(getRedrawnFrame(DRAWN, measured)).toBe(measured);
    });
  });
});
