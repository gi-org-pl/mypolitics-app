import { describe, expect, it } from "vitest";

import { getTextZone } from "./getTextZone";

describe("getTextZone()", () => {
  describe("given the box of a band and of its text on the page", () => {
    it("returns the text's box inside the band, 16 px larger on every side", () => {
      expect(
        getTextZone(
          { left: 0, top: 300 },
          { left: 104, top: 420, width: 640, height: 180 },
        ),
      ).toEqual({ x: 88, y: 104, width: 672, height: 212 });
    });
  });
});
