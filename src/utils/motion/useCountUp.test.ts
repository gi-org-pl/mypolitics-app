import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCountUp } from "./useCountUp";

const stubReducedMotion = (isReduced: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: isReduced })),
  );

describe("useCountUp()", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "performance"] });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("before it runs", () => {
    it("is 0", () => {
      stubReducedMotion(false);

      expect(renderHook(() => useCountUp(78, false, 1200)).result.current).toBe(
        0,
      );
    });
  });

  describe("when it runs", () => {
    it("counts up, eased, and ends on the target", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useCountUp(78, true, 1200));

      act(() => vi.advanceTimersByTime(600));

      expect(result.current).toBeGreaterThan(0);
      expect(result.current).toBeLessThan(78);

      act(() => vi.advanceTimersByTime(700));

      expect(result.current).toBe(78);
    });
  });

  describe("under reduced motion", () => {
    it("is the target from the first render on, never 0", () => {
      stubReducedMotion(true);

      const values: number[] = [];

      renderHook(() => values.push(useCountUp(78, true, 1200)));

      expect(values).not.toContain(0);
      expect(values.at(0)).toBe(78);
    });

    it("is the target from the render where it is told to run", () => {
      stubReducedMotion(true);

      const values: number[] = [];
      const { rerender } = renderHook(
        ({ isRunning }) => values.push(useCountUp(78, isRunning, 1200)),
        { initialProps: { isRunning: false } },
      );

      rerender({ isRunning: true });

      expect(values).toEqual([0, 78]);
    });
  });
});
