import { describe, expect, it } from "vitest";

import { createTestCanvas } from "./createTestCanvas";

describe("createTestCanvas()", () => {
  describe("given nothing", () => {
    it("returns a dark desktop canvas", () => {
      const canvas = createTestCanvas();

      expect(canvas.width).toBe(1440);
      expect(canvas.height).toBe(520);
      expect(canvas.base).toBe("#003642");
    });
  });

  describe("given the light mode and a size", () => {
    it("returns a light canvas of that size", () => {
      const canvas = createTestCanvas({
        width: 375,
        height: 380,
        mode: "light",
      });

      expect(canvas.width).toBe(375);
      expect(canvas.base).toBe("#F3F6F7");
    });
  });

  describe("given the same seed twice", () => {
    it("draws the same random numbers", () => {
      expect(createTestCanvas().random()).toBe(createTestCanvas().random());
    });
  });
});
