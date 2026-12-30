import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { isMotionReduced } from "./isMotionReduced";
import { setMotionPaused } from "./setMotionPaused";

describe("isMotionReduced()", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given a person who has not chosen", () => {
    it.each([true, false])("is the setting of their browser, %s", (matches) => {
      stubReducedMotion(matches);

      expect(isMotionReduced()).toBe(matches);
    });
  });

  describe.each([true, false])(
    "given a browser that answers %s to reduced motion",
    (matches) => {
      it.each([true, false])("is what the person chose, %s", (isPaused) => {
        stubReducedMotion(matches);
        setMotionPaused(isPaused);

        expect(isMotionReduced()).toBe(isPaused);
      });
    },
  );
});
