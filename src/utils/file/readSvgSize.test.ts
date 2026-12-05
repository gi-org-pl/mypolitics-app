import { describe, expect, it } from "vitest";

import { readSvgSize } from "./readSvgSize";

const svg = (attributes: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" ${attributes}></svg>`;

describe("readSvgSize()", () => {
  describe("given a width and a height in pixels", () => {
    it("returns them", () => {
      expect(
        readSvgSize(svg('width="512" height="512px" viewBox="0 0 10 10"')),
      ).toEqual({ width: 512, height: 512 });
    });
  });

  describe("given only a viewBox, or sizes not in pixels", () => {
    it("returns the viewBox's size", () => {
      expect(readSvgSize(svg('viewBox="0 0 512 256"'))).toEqual({
        width: 512,
        height: 256,
      });
      expect(
        readSvgSize(svg('width="100%" height="100%" viewBox="0,0,64,64"')),
      ).toEqual({ width: 64, height: 64 });
    });
  });

  describe("given no size, a broken viewBox, or no SVG", () => {
    it("returns nothing", () => {
      expect(readSvgSize(svg(""))).toBeUndefined();
      expect(readSvgSize(svg('viewBox="0 0 a b"'))).toBeUndefined();
      expect(readSvgSize("<html></html>")).toBeUndefined();
    });
  });
});
