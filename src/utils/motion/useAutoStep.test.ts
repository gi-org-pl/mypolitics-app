import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useAutoStep } from "./useAutoStep";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches })),
  );

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

describe("useAutoStep()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => stubReducedMotion(false));

    it("starts at the first step and moves on every interval, then starts over", () => {
      const { result } = renderHook(() => useAutoStep(3, 1000));

      expect(result.current).toBe(0);
      advance(1000);
      expect(result.current).toBe(1);
      advance(1000);
      expect(result.current).toBe(2);
      advance(1000);
      expect(result.current).toBe(0);
    });

    it("stands still while paused", () => {
      const { result, rerender } = renderHook(
        ({ isPaused }) => useAutoStep(3, 1000, isPaused),
        { initialProps: { isPaused: false } },
      );

      advance(1000);
      rerender({ isPaused: true });
      advance(5000);

      expect(result.current).toBe(1);
    });

    it("does not move with a single step", () => {
      const { result } = renderHook(() => useAutoStep(1, 1000));

      advance(5000);

      expect(result.current).toBe(0);
    });

    it("stops when it is gone", () => {
      const { unmount } = renderHook(() => useAutoStep(3, 1000));

      unmount();

      expect(vi.getTimerCount()).toBe(0);
    });
  });

  describe("given reduced motion", () => {
    beforeEach(() => stubReducedMotion(true));

    it("shows the last step, and does not move", () => {
      const { result } = renderHook(() => useAutoStep(3, 1000));

      expect(result.current).toBe(2);
      advance(5000);
      expect(result.current).toBe(2);
    });

    it("shows the only step there is when given none", () => {
      const { result } = renderHook(() => useAutoStep(0, 1000));

      expect(result.current).toBe(0);
    });
  });
});
