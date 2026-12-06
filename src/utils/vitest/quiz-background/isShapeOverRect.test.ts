import { describe, expect, it } from "vitest";

import type { QuizBackgroundShape } from "@/types/quiz-background";

import { isShapeOverRect } from "./isShapeOverRect";

const RECT = { x: 100, y: 100, width: 100, height: 50 };

const shape = (
  element: QuizBackgroundShape["element"],
  attributes: QuizBackgroundShape["attributes"],
): QuizBackgroundShape => ({ element, attributes, color: "#000000" });

describe("isShapeOverRect()", () => {
  describe("given a disc", () => {
    it("is over the rectangle when its edge reaches it", () => {
      expect(
        isShapeOverRect(shape("circle", { cx: 90, cy: 120, r: 11 }), RECT),
      ).toBe(true);
      expect(
        isShapeOverRect(shape("circle", { cx: 90, cy: 120, r: 9 }), RECT),
      ).toBe(false);
    });

    it("counts half its line width", () => {
      expect(
        isShapeOverRect(
          shape("circle", { cx: 90, cy: 120, r: 9, strokeWidth: 4 }),
          RECT,
        ),
      ).toBe(true);
    });
  });

  describe("given a box", () => {
    it("is over the rectangle when the boxes overlap", () => {
      expect(
        isShapeOverRect(
          shape("rect", { x: 190, y: 140, width: 20, height: 20 }),
          RECT,
        ),
      ).toBe(true);
      expect(
        isShapeOverRect(
          shape("rect", { x: 210, y: 140, width: 20, height: 20 }),
          RECT,
        ),
      ).toBe(false);
    });
  });

  describe("given a line", () => {
    it("is over the rectangle when the line crosses it, even with no point inside", () => {
      expect(
        isShapeOverRect(
          shape("path", { d: "M0 120 L400 120", fill: "none", strokeWidth: 2 }),
          RECT,
        ),
      ).toBe(true);
    });

    it("is not over the rectangle when it passes beside it", () => {
      expect(
        isShapeOverRect(
          shape("path", { d: "M0 80 L400 80", fill: "none", strokeWidth: 10 }),
          RECT,
        ),
      ).toBe(false);
    });

    it("is over the rectangle when its width reaches it", () => {
      expect(
        isShapeOverRect(
          shape("path", { d: "M0 80 L400 80", fill: "none", strokeWidth: 41 }),
          RECT,
        ),
      ).toBe(true);
    });

    it("is over the rectangle when it starts inside it", () => {
      expect(
        isShapeOverRect(shape("path", { d: "M150 120", fill: "none" }), RECT),
      ).toBe(true);
    });
  });

  describe("given a filled path", () => {
    it("is over the rectangle when it encloses it", () => {
      expect(
        isShapeOverRect(
          shape("path", {
            d: "M0 0 L400 0 L400 400 L0 400 Z",
            fill: "#000000",
          }),
          RECT,
        ),
      ).toBe(true);
    });

    it("is not over the rectangle when it lies elsewhere", () => {
      expect(
        isShapeOverRect(
          shape("path", {
            d: "M300 300 C320 300 340 320 340 340 Z",
            fill: "#000000",
          }),
          RECT,
        ),
      ).toBe(false);
    });
  });

  describe("given a turned ellipse", () => {
    it("takes the square of its longer radius", () => {
      expect(
        isShapeOverRect(
          shape("ellipse", { cx: 60, cy: 120, rx: 50, ry: 10 }),
          RECT,
        ),
      ).toBe(true);
    });
  });
});
