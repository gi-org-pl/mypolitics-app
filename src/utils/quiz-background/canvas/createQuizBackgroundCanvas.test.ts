import { describe, expect, it } from "vitest";

import { QUIZ_BACKGROUND_TONE } from "@/constants/quiz-background";
import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { createMulberry32 } from "@/utils/number/createMulberry32";

import { createQuizBackgroundCanvas } from "./createQuizBackgroundCanvas";

const BASE = "#003642";
const SAFE = { x: 0, y: 0, width: 400, height: 200 };

const createCanvas = (palette: string[], mode: "dark" | "light" = "dark") =>
  createQuizBackgroundCanvas({
    width: 1440,
    height: 400,
    base: mode === "dark" ? BASE : "#F3F6F7",
    palette,
    safe: SAFE,
    mode,
    random: createMulberry32(1),
  });

describe("createQuizBackgroundCanvas()", () => {
  describe("given a wide band", () => {
    it("takes 11% of the shorter side as the unit when that is more", () => {
      expect(createCanvas([]).unit).toBeCloseTo(44);
    });
  });

  describe("given a very wide and low band", () => {
    it("takes 3% of the longer side as the unit", () => {
      const canvas = createQuizBackgroundCanvas({
        width: 2000,
        height: 100,
        base: BASE,
        palette: [],
        mode: "dark",
        random: createMulberry32(1),
      });

      expect(canvas.unit).toBeCloseTo(60);
    });
  });

  describe("given a palette", () => {
    it("puts the three accents in the first, third and fifth slot of five and the tone elsewhere", () => {
      const canvas = createCanvas(["#E54C3C", "#4EB96F", "#4E8EAC", "#F89D37"]);

      expect([0, 1, 2, 3, 4, 5, -5].map(canvas.colorAt)).toEqual([
        "#E54C3C",
        QUIZ_BACKGROUND_TONE,
        "#4EB96F",
        QUIZ_BACKGROUND_TONE,
        "#4E8EAC",
        "#E54C3C",
        "#E54C3C",
      ]);
    });

    it("repeats the first accent when there is only one, and leaves the fifth slot tonal", () => {
      const canvas = createCanvas(["#E54C3C"]);

      expect(canvas.colorAt(2)).toBe("#E54C3C");
      expect(canvas.colorAt(4)).toBe(QUIZ_BACKGROUND_TONE);
    });
  });

  describe("when a colour is tinted", () => {
    it("is calmer at the text than far from it", () => {
      const canvas = createCanvas(["#F89D37"]);
      const atText = canvas.tint("#F89D37", 0.9, { x: 100, y: 100 });
      const farAway = canvas.tint("#F89D37", 0.9, { x: 1400, y: 380 });

      expect(getContrastRatio(atText, BASE)).toBeLessThanOrEqual(1.12);
      expect(getContrastRatio(farAway, BASE)).toBeGreaterThan(
        getContrastRatio(atText, BASE) ?? 0,
      );
      expect(getContrastRatio(farAway, BASE)).toBeLessThanOrEqual(1.6);
    });

    it("keeps white text readable on it", () => {
      const canvas = createCanvas(["#FFEB3B"]);

      expect(
        getContrastRatio(
          canvas.tint("#FFEB3B", 1, { x: 1400, y: 380 }),
          "#ffffff",
        ),
      ).toBeGreaterThanOrEqual(4.7);
    });

    it("draws the tone in the colour of the text, faintly", () => {
      const canvas = createCanvas([], "light");
      const quiet = canvas.quiet({ x: 1400, y: 380 });
      const muted = canvas.muted({ x: 1400, y: 380 });

      expect(getContrastRatio(quiet, "#F3F6F7")).toBeLessThanOrEqual(1.12);
      expect(getContrastRatio(muted, "#F3F6F7")).toBeGreaterThanOrEqual(
        getContrastRatio(quiet, "#F3F6F7") ?? 0,
      );
    });
  });

  describe("given text away from the centre", () => {
    it("puts the focus away from the text", () => {
      expect(createCanvas([]).focus.x).toBeGreaterThan(720);
    });
  });
});
