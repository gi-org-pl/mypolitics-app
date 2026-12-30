import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { loopingMotionStore } from "@/utils/looping-motion/loopingMotionStore";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useExampleAdvance } from "./useExampleAdvance";

describe("useExampleAdvance()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given three examples", () => {
    it("moves on by itself and comes back to the first after the last", () => {
      const { result } = renderHook(() => useExampleAdvance(3, 1000, false));

      expect(result.current.index).toBe(0);
      act(() => vi.advanceTimersByTime(1000));
      expect(result.current.index).toBe(1);
      act(() => vi.advanceTimersByTime(2000));
      expect(result.current.index).toBe(0);
    });

    it("stays on the example the person picks, for good", () => {
      const { result } = renderHook(() => useExampleAdvance(3, 1000, false));

      act(() => result.current.pick(2));
      act(() => vi.advanceTimersByTime(10_000));

      expect(result.current.index).toBe(2);
    });

    it("holds still while held, and moves on again when let go", () => {
      const { result, rerender } = renderHook(
        ({ isHeld }) => useExampleAdvance(3, 1000, isHeld),
        { initialProps: { isHeld: true } },
      );

      act(() => vi.advanceTimersByTime(5000));
      expect(result.current.index).toBe(0);

      rerender({ isHeld: false });
      act(() => vi.advanceTimersByTime(1000));
      expect(result.current.index).toBe(1);
    });
  });

  describe("given the way to stop the movement (WCAG 2.2.2)", () => {
    it("asks for it until the person picks an example", () => {
      const { result } = renderHook(() => useExampleAdvance(3, 1000, false));

      expect(loopingMotionStore.count).toBe(1);

      act(() => result.current.pick(1));
      expect(loopingMotionStore.count).toBe(0);
    });

    it("does not ask for it with one example", () => {
      renderHook(() => useExampleAdvance(1, 1000, false));

      expect(loopingMotionStore.count).toBe(0);
    });
  });

  describe("under reduced motion", () => {
    it("never moves by itself", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useExampleAdvance(3, 1000, false));

      act(() => vi.advanceTimersByTime(10_000));
      expect(result.current.index).toBe(0);
    });
  });

  describe("while the visitor has stopped the movement", () => {
    it("never moves by itself", () => {
      window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");

      const { result } = renderHook(() => useExampleAdvance(3, 1000, false));

      act(() => vi.advanceTimersByTime(10_000));
      expect(result.current.index).toBe(0);
    });
  });

  describe("given one example", () => {
    it("stays on it", () => {
      const { result } = renderHook(() => useExampleAdvance(1, 1000, false));

      act(() => vi.advanceTimersByTime(10_000));
      expect(result.current.index).toBe(0);
    });
  });
});
