import { describe, expect, it } from "vitest";

import { isFrameKept } from "./isFrameKept";

const SAFE = { x: 100, y: 80, width: 400, height: 120 };
const DRAWN = { width: 1440, height: 1000, safe: SAFE };

describe("isFrameKept()", () => {
  describe("given the same measurement again", () => {
    it("keeps the frame, with or without a text zone", () => {
      expect(isFrameKept(DRAWN, { ...DRAWN, safe: { ...SAFE } })).toBe(true);
      expect(
        isFrameKept({ width: 375, height: 380 }, { width: 375, height: 380 }),
      ).toBe(true);
    });
  });

  describe("given a band whose height changed within its picture", () => {
    it.each([999, 900, 750])("keeps the frame at a height of %i", (height) => {
      expect(isFrameKept(DRAWN, { ...DRAWN, height })).toBe(true);
    });
  });

  describe("given a band that outgrew its picture", () => {
    it("draws anew", () => {
      expect(isFrameKept(DRAWN, { ...DRAWN, height: 1001 })).toBe(false);
    });
  });

  describe("given a band that shows too little of its picture", () => {
    it("draws anew", () => {
      expect(isFrameKept(DRAWN, { ...DRAWN, height: 749 })).toBe(false);
    });
  });

  describe("given another width", () => {
    it.each([1439, 1441])("draws anew at a width of %i", (width) => {
      expect(isFrameKept(DRAWN, { ...DRAWN, width })).toBe(false);
    });
  });

  describe("given text that moved within its margin", () => {
    it.each([
      [{ ...SAFE, x: SAFE.x + 16 }],
      [{ ...SAFE, y: SAFE.y - 16 }],
      [{ ...SAFE, height: SAFE.height + 16 }],
      [{ ...SAFE, width: SAFE.width - 16 }],
    ])("keeps the frame for %j", (safe) => {
      expect(isFrameKept(DRAWN, { ...DRAWN, safe })).toBe(true);
    });
  });

  describe("given text that moved beyond its margin", () => {
    it.each([
      [{ ...SAFE, x: SAFE.x + 17 }],
      [{ ...SAFE, y: SAFE.y - 17 }],
      [{ ...SAFE, height: SAFE.height + 17 }],
      [{ ...SAFE, width: SAFE.width - 17 }],
    ])("draws anew for %j", (safe) => {
      expect(isFrameKept(DRAWN, { ...DRAWN, safe })).toBe(false);
    });
  });

  describe("given text that appeared or went away", () => {
    it("draws anew", () => {
      expect(isFrameKept(DRAWN, { ...DRAWN, safe: undefined })).toBe(false);
      expect(isFrameKept({ width: 375, height: 380 }, { ...DRAWN })).toBe(
        false,
      );
    });
  });
});
