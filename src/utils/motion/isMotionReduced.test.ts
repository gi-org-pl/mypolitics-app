import { afterEach, describe, expect, it, vi } from "vitest";

import { isMotionReduced } from "./isMotionReduced";
import { setMotionPaused } from "./setMotionPaused";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches })),
  );

describe("isMotionReduced()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given motion allowed and nothing stopped", () => {
    it("is false", () => {
      stubReducedMotion(false);

      expect(isMotionReduced()).toBe(false);
    });
  });

  describe("given the visitor asked the system for less motion", () => {
    it("is true", () => {
      stubReducedMotion(true);

      expect(isMotionReduced()).toBe(true);
    });
  });

  describe("given the visitor stopped the movement on the site", () => {
    it("is true", () => {
      stubReducedMotion(false);
      setMotionPaused(true);

      expect(isMotionReduced()).toBe(true);
    });
  });
});
