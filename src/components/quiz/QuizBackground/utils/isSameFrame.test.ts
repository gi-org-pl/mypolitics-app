import { describe, expect, it } from "vitest";

import { isSameFrame } from "./isSameFrame";

const SAFE = { x: 0, y: 54, width: 375, height: 152 };

describe("isSameFrame()", () => {
  describe("given two equal measurements", () => {
    it("returns true, with or without a text zone", () => {
      expect(
        isSameFrame(
          { width: 375, height: 380, safe: SAFE },
          { width: 375, height: 380, safe: { ...SAFE } },
        ),
      ).toBe(true);
      expect(
        isSameFrame({ width: 375, height: 380 }, { width: 375, height: 380 }),
      ).toBe(true);
    });
  });

  describe("given measurements that differ", () => {
    it.each([
      [{ width: 376, height: 380, safe: SAFE }],
      [{ width: 375, height: 381, safe: SAFE }],
      [{ width: 375, height: 380, safe: { ...SAFE, y: 55 } }],
      [{ width: 375, height: 380, safe: { ...SAFE, height: 160 } }],
      [{ width: 375, height: 380 }],
    ])("returns false for %j", (other) => {
      expect(isSameFrame({ width: 375, height: 380, safe: SAFE }, other)).toBe(
        false,
      );
    });
  });
});
