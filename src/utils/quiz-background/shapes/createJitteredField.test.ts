import { describe, expect, it } from "vitest";

import { createTestCanvas } from "@/utils/vitest/quiz-background/createTestCanvas";

import { createJitteredField } from "./createJitteredField";

describe("createJitteredField()", () => {
  describe("given a canvas and a spacing", () => {
    it("covers the whole canvas and a little beyond", () => {
      const canvas = createTestCanvas({ width: 400, height: 200 });
      const points = createJitteredField(canvas, 2);
      const step = 2 * canvas.unit;
      const xs = points.map((point) => point.x);

      expect(points.length).toBeGreaterThanOrEqual(
        Math.ceil(400 / step) * Math.ceil(200 / step),
      );
      expect(Math.min(...xs)).toBeLessThan(step * 0.4);
      expect(Math.max(...xs)).toBeGreaterThan(400 - step);
    });

    it("starts the grid outside the top left corner", () => {
      const canvas = createTestCanvas({ width: 400, height: 200 });
      const step = 2 * canvas.unit;

      expect(createJitteredField(canvas, 2, 0)[0]).toEqual({
        x: -step * 0.3,
        y: -step * 0.3,
      });
    });

    it("gives the same points for the same seed", () => {
      expect(createJitteredField(createTestCanvas(), 3)).toEqual(
        createJitteredField(createTestCanvas(), 3),
      );
    });
  });
});
