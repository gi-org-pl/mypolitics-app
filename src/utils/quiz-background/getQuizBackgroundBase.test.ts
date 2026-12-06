import { afterEach, describe, expect, it, vi } from "vitest";

import {
  QUIZ_BACKGROUND_DARK_BASE,
  QUIZ_BACKGROUND_LIGHT_BASE,
} from "@/constants/quiz-background";
import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { mixColors } from "@/utils/color/mixColors";

import { getQuizBackgroundBase } from "./getQuizBackgroundBase";

describe("getQuizBackgroundBase()", () => {
  describe("given the light mode", () => {
    it("returns the tonal band whatever the palette", () => {
      expect(getQuizBackgroundBase(["#E54C3C"], "light")).toBe(
        QUIZ_BACKGROUND_LIGHT_BASE,
      );
    });
  });

  describe("given the dark mode and a dark first colour", () => {
    it("tints the dark teal with 28% of it", () => {
      expect(getQuizBackgroundBase(["#945BA4", "#4EB96F"], "dark")).toBe(
        mixColors(QUIZ_BACKGROUND_DARK_BASE, "#945BA4", 0.28),
      );
    });
  });

  describe("given the dark mode and a bright first colour", () => {
    it("keeps the 28% tint, since white text keeps 4.5:1 on it", () => {
      const base = getQuizBackgroundBase(["#FFEB3B"], "dark");

      expect(base).toBe(mixColors(QUIZ_BACKGROUND_DARK_BASE, "#FFEB3B", 0.28));
      expect(getContrastRatio(base, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    });
  });

  describe("given a lighter dark base, on which the full tint loses the contrast", () => {
    afterEach(() => {
      vi.doUnmock("@/constants/quiz-background");
      vi.resetModules();
    });

    const loadWithBase = async (base: string) => {
      vi.resetModules();
      vi.doMock("@/constants/quiz-background", async (importOriginal) => ({
        ...(await importOriginal<object>()),
        QUIZ_BACKGROUND_DARK_BASE: base,
      }));

      return (await import("./getQuizBackgroundBase")).getQuizBackgroundBase;
    };

    it("takes less of the colour, step by step, until white text keeps 4.5:1", async () => {
      const getBase = await loadWithBase("#6E6E6E");
      const base = getBase(["#C0C0C0"], "dark");

      expect(base).not.toBe(mixColors("#6E6E6E", "#C0C0C0", 0.28));
      expect(base).not.toBe("#6E6E6E");
      expect(getContrastRatio(base, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    });

    it("returns the plain base when no share keeps the contrast", async () => {
      const getBase = await loadWithBase("#767676");

      expect(getBase(["#FFFFFF"], "dark")).toBe("#767676");
    });
  });

  describe("given the dark mode and no colour", () => {
    it("returns the plain dark teal", () => {
      expect(getQuizBackgroundBase([], "dark")).toBe(QUIZ_BACKGROUND_DARK_BASE);
    });
  });
});
