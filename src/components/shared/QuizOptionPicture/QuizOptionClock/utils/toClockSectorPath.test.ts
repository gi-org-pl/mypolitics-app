import { describe, expect, it } from "vitest";

import { toClockSectorPath } from "./toClockSectorPath";

describe("toClockSectorPath()", () => {
  describe("given a quarter of an hour", () => {
    it("runs from twelve o'clock to three", () => {
      expect(toClockSectorPath(15, 16, 16, 10)).toBe(
        "M16 16L16 6A10 10 0 0 1 26 16Z",
      );
    });
  });

  describe("given more than half an hour", () => {
    it("takes the long way round", () => {
      expect(toClockSectorPath(45, 16, 16, 10)).toBe(
        "M16 16L16 6A10 10 0 1 1 6 16Z",
      );
    });
  });

  describe("given an hour or more", () => {
    it("fills the whole face", () => {
      expect(toClockSectorPath(90, 16, 16, 10)).toBe(
        "M16 6A10 10 0 1 1 16 26A10 10 0 1 1 16 6Z",
      );
    });
  });

  describe("given no time", () => {
    it("draws nothing", () => {
      expect(toClockSectorPath(0, 16, 16, 10)).toBe("");
      expect(toClockSectorPath(Number.NaN, 16, 16, 10)).toBe("");
    });
  });
});
