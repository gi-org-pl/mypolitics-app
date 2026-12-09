import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useIsPageTransitionAllowed } from "./useIsPageTransitionAllowed";

describe("useIsPageTransitionAllowed()", () => {
  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    it("is true", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useIsPageTransitionAllowed());

      expect(result.current).toBe(true);
    });

    it("is false once the taker stops motion, and true when they resume it", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useIsPageTransitionAllowed());

      act(() => setMotionPaused(true));
      expect(result.current).toBe(false);

      act(() => setMotionPaused(false));
      expect(result.current).toBe(true);
    });
  });

  describe("given reduced motion", () => {
    it("is false", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useIsPageTransitionAllowed());

      expect(result.current).toBe(false);
    });
  });
});
