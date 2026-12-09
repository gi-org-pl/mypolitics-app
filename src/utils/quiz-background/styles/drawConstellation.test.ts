import { describe, expect, it } from "vitest";

import { createTestCanvas } from "@/utils/vitest/quiz-background/createTestCanvas";
import { getShapeBounds } from "@/utils/vitest/quiz-background/getShapeBounds";

import { drawConstellation } from "./drawConstellation";

describe("drawConstellation()", () => {
  describe.each([
    ["a desktop band", 1440, 520],
    ["a phone band", 375, 380],
  ])("given %s", (_, width, height) => {
    it("draws the same shapes for the same seed", () => {
      expect(drawConstellation(createTestCanvas({ width, height }))).toEqual(
        drawConstellation(createTestCanvas({ width, height })),
      );
    });

    it("draws shapes that reach every quarter of the band", () => {
      const shapes = drawConstellation(createTestCanvas({ width, height }));
      const bounds = shapes.map(getShapeBounds);

      expect(shapes.length).toBeGreaterThan(0);
      for (const [x, y] of [
        [width * 0.25, height * 0.25],
        [width * 0.75, height * 0.25],
        [width * 0.25, height * 0.75],
        [width * 0.75, height * 0.75],
      ]) {
        const reach = Math.max(width, height) * 0.25;

        expect(
          bounds.some(
            (box) =>
              box.x - reach <= x &&
              x <= box.x + box.width + reach &&
              box.y - reach <= y &&
              y <= box.y + box.height + reach,
          ),
        ).toBe(true);
      }
    });
  });
});
