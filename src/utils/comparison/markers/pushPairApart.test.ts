import { describe, expect, it } from "vitest";

import { pushPairApart } from "./pushPairApart";

const bounds = { left: 0, top: 0, right: 300, bottom: 300 };
const right = { x: 1, y: 0 };

describe("pushPairApart()", () => {
  describe("given room on both sides", () => {
    it("moves each point by half the distance", () => {
      expect(
        pushPairApart(
          { x: 150, y: 150 },
          { x: 160, y: 150 },
          right,
          20,
          bounds,
        ),
      ).toEqual([
        { x: 140, y: 150 },
        { x: 170, y: 150 },
      ]);
    });
  });

  describe("given the first point stopped by the box", () => {
    it("moves the second the rest of the way", () => {
      expect(
        pushPairApart({ x: 0, y: 150 }, { x: 10, y: 150 }, right, 20, bounds),
      ).toEqual([
        { x: 0, y: 150 },
        { x: 30, y: 150 },
      ]);
    });
  });

  describe("given the second point stopped by the box", () => {
    it("moves the first the rest of the way", () => {
      expect(
        pushPairApart(
          { x: 290, y: 150 },
          { x: 300, y: 150 },
          right,
          20,
          bounds,
        ),
      ).toEqual([
        { x: 270, y: 150 },
        { x: 300, y: 150 },
      ]);
    });
  });
});
