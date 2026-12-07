import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { useIsStartButtonStill } from "./useIsStartButtonStill";

// The system setting, which a test fixes.
const mockMatchMedia = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

describe("useIsStartButtonStill()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given the system allows movement and nothing is stopped", () => {
    it("moves", () => {
      mockMatchMedia(false);
      const { result } = renderHook(() => useIsStartButtonStill());

      expect(result.current).toBe(false);
    });

    describe("when the story asks for the still version", () => {
      it("stands still", () => {
        mockMatchMedia(false);
        const { result } = renderHook(() => useIsStartButtonStill(true));

        expect(result.current).toBe(true);
      });
    });

    describe("when the visitor stops the movement on the site", () => {
      it("stands still", () => {
        mockMatchMedia(false);
        const { result } = renderHook(() => useIsStartButtonStill());

        act(() => setMotionPaused(true));

        expect(result.current).toBe(true);
      });
    });
  });

  describe("given the system asks for less movement", () => {
    it("stands still", () => {
      mockMatchMedia(true);
      const { result } = renderHook(() => useIsStartButtonStill());

      expect(result.current).toBe(true);
    });
  });
});
