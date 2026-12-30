import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { loopingMotionStore } from "@/utils/looping-motion/loopingMotionStore";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { setMotionPaused } from "./setMotionPaused";
import { useAutoStep } from "./useAutoStep";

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

    it("starts at the first step, moves on every interval, and stops on the last one", () => {
      const { result } = renderHook(() => useAutoStep(3, 1000));

      expect(result.current).toBe(0);
      advance(1000);
      expect(result.current).toBe(1);
      advance(1000);
      expect(result.current).toBe(2);
      advance(10_000);
      expect(result.current).toBe(2);
      expect(vi.getTimerCount()).toBe(0);
    });

    it("plays again when it is mounted again", () => {
      const { result, unmount } = renderHook(() => useAutoStep(3, 1000));

      advance(5000);
      expect(result.current).toBe(2);
      unmount();

      const again = renderHook(() => useAutoStep(3, 1000));

      expect(again.result.current).toBe(0);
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

    it("shows the last step at once, and does not move", () => {
      const { result } = renderHook(() => useAutoStep(3, 1000));

      expect(result.current).toBe(2);
      expect(vi.getTimerCount()).toBe(0);
      advance(5000);
      expect(result.current).toBe(2);
    });

    it("shows the only step there is when given none", () => {
      const { result } = renderHook(() => useAutoStep(0, 1000));

      expect(result.current).toBe(0);
    });
  });

  describe("when the movement is stopped on the way", () => {
    it("shows the last step, and goes on from where it was when it resumes", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useAutoStep(4, 1000));

      advance(1000);
      act(() => setMotionPaused(true));
      expect(result.current).toBe(3);
      advance(5000);

      act(() => setMotionPaused(false));
      expect(result.current).toBe(1);
      advance(1000);
      expect(result.current).toBe(2);
    });
  });

  describe("given a rest", () => {
    it("rests on the last step, then starts again from the first", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useAutoStep(3, 100, false, 500));

      act(() => vi.advanceTimersByTime(200));
      expect(result.current).toBe(2);

      act(() => vi.advanceTimersByTime(499));
      expect(result.current).toBe(2);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toBe(0);

      act(() => vi.advanceTimersByTime(100));
      expect(result.current).toBe(1);
    });

    it("keeps the last step under reduced motion", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useAutoStep(3, 100, false, 500));

      act(() => vi.advanceTimersByTime(5000));
      expect(result.current).toBe(2);
    });

    it("counts as movement that needs a way to stop it, unlike a play that ends", () => {
      const looping = renderHook(() => useAutoStep(3, 100, false, 500));

      expect(loopingMotionStore.count).toBe(1);
      looping.unmount();

      renderHook(() => useAutoStep(3, 100));
      expect(loopingMotionStore.count).toBe(0);
    });
  });
});
