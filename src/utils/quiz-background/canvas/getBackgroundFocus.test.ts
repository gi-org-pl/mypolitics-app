import { describe, expect, it } from "vitest";

import { getBackgroundFocus } from "./getBackgroundFocus";

describe("getBackgroundFocus()", () => {
  describe("given a band without text", () => {
    it("returns the centre", () => {
      expect(getBackgroundFocus(1440, 400)).toEqual({ x: 720, y: 200 });
    });
  });

  describe("given text on the left of the band", () => {
    it("returns a candidate on the right, farthest from the text", () => {
      expect(
        getBackgroundFocus(1440, 400, {
          x: 0,
          y: 100,
          width: 600,
          height: 200,
        }),
      ).toEqual({ x: 1080, y: 120 });
    });
  });

  describe("given text in the middle of the band", () => {
    it("returns a corner candidate", () => {
      const focus = getBackgroundFocus(1440, 400, {
        x: 560,
        y: 150,
        width: 320,
        height: 100,
      });

      expect([360, 1080]).toContain(focus.x);
      expect([120, 280]).toContain(focus.y);
    });
  });
});
