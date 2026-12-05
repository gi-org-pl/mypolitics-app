import { describe, expect, it } from "vitest";

import { getZoomWindow } from "./getZoomWindow";

describe("getZoomWindow()", () => {
  describe("given points spread over 0.5", () => {
    it("shows them with a margin around their middle", () => {
      const window = getZoomWindow([
        { x: 0, y: 0 },
        { x: 0.5, y: -0.2 },
      ]);

      expect(window.centre.x).toBeCloseTo(0.25, 12);
      expect(window.centre.y).toBeCloseTo(-0.1, 12);
      expect(window.half).toBeCloseTo(0.4, 12);
      expect(window.scale).toBeCloseTo(2.5, 12);
    });
  });

  describe("given points close together", () => {
    it("shows at least 0.3 each way", () => {
      const window = getZoomWindow([
        { x: 0, y: 0 },
        { x: 0.1, y: -0.05 },
      ]);

      expect(window.half).toBe(0.3);
      expect(window.scale).toBeCloseTo(1 / 0.3, 12);
    });
  });

  describe("given points near the edge of the map", () => {
    it("moves the window onto the map", () => {
      const window = getZoomWindow([
        { x: 0.9, y: 0.9 },
        { x: 1, y: 1 },
      ]);

      expect(window.centre).toEqual({ x: 0.7, y: 0.7 });
    });
  });

  describe("given points over the whole map", () => {
    it("shows the whole map", () => {
      expect(
        getZoomWindow([
          { x: -1, y: -1 },
          { x: 1, y: 1 },
        ]),
      ).toEqual({ centre: { x: 0, y: 0 }, half: 1, scale: 1 });
    });
  });

  describe("given no points", () => {
    it("shows the whole map", () => {
      expect(getZoomWindow([])).toEqual({
        centre: { x: 0, y: 0 },
        half: 1,
        scale: 1,
      });
    });
  });
});
