import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "./setMotionPaused";
import { useRandomStep } from "./useRandomStep";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

// A seeded random: the same numbers in the same order on every run.
const seeded = (seed: number) => {
  let state = seed;

  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;

    return state / 2_147_483_648;
  };
};

const OPTIONS = { minMs: 4000, maxMs: 9000 };

describe("useRandomStep()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given a wait drawn at the shortest end", () => {
    it("moves one step after the shortest wait, not before", () => {
      const { result } = renderHook(() =>
        useRandomStep(3, { ...OPTIONS, random: () => 0 }),
      );

      act(() => vi.advanceTimersByTime(3999));
      expect(result.current).toBe(0);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toBe(1);
    });
  });

  describe("given a wait drawn at the longest end", () => {
    it("moves after the longest wait", () => {
      const { result } = renderHook(() =>
        useRandomStep(3, { ...OPTIONS, random: () => 0.9999 }),
      );

      act(() => vi.advanceTimersByTime(8998));
      expect(result.current).toBe(0);

      act(() => vi.advanceTimersByTime(2));
      expect(result.current).toBe(1);
    });
  });

  describe("given the last step", () => {
    it("starts again from the first", () => {
      const { result } = renderHook(() =>
        useRandomStep(2, { ...OPTIONS, random: () => 0 }),
      );

      act(() => vi.advanceTimersByTime(4000));
      act(() => vi.advanceTimersByTime(4000));

      expect(result.current).toBe(0);
    });
  });

  describe("given two users with their own draws", () => {
    it("never moves them at the same moment", () => {
      const first = seeded(7);
      const second = seeded(8);
      const moments: [number[], number[]] = [[], []];
      const { result } = renderHook(() => [
        useRandomStep(16, { ...OPTIONS, random: first }),
        useRandomStep(16, { ...OPTIONS, random: second }),
      ]);
      let previous = [0, 0];

      for (let time = 0; time < 60_000; time += 100) {
        act(() => vi.advanceTimersByTime(100));
        result.current.forEach((step, index) => {
          if (step !== previous[index]) moments[index]?.push(time);
        });
        previous = [...result.current];
      }

      expect(moments[0].length).toBeGreaterThan(5);
      expect(moments[1].length).toBeGreaterThan(5);
      expect(moments[0].filter((time) => moments[1].includes(time))).toEqual(
        [],
      );
    });
  });

  describe("while paused", () => {
    it("stands still and keeps its step, then goes on", () => {
      const { result, rerender } = renderHook(
        ({ isPaused }) =>
          useRandomStep(3, { ...OPTIONS, isPaused, random: () => 0 }),
        { initialProps: { isPaused: false } },
      );

      act(() => vi.advanceTimersByTime(4000));
      rerender({ isPaused: true });
      act(() => vi.advanceTimersByTime(20_000));
      expect(result.current).toBe(1);

      rerender({ isPaused: false });
      act(() => vi.advanceTimersByTime(4000));
      expect(result.current).toBe(2);
    });
  });

  describe("given reduced motion", () => {
    it("runs no timer and stays on the first step", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useRandomStep(3, OPTIONS));

      expect(vi.getTimerCount()).toBe(0);
      act(() => vi.advanceTimersByTime(60_000));
      expect(result.current).toBe(0);
    });
  });

  describe("given fewer than two steps", () => {
    it("runs no timer", () => {
      const { result } = renderHook(() => useRandomStep(1, OPTIONS));

      expect(vi.getTimerCount()).toBe(0);
      expect(result.current).toBe(0);
    });
  });

  describe("given no steps", () => {
    it("is the first step", () => {
      const { result } = renderHook(() => useRandomStep(0, OPTIONS));

      expect(result.current).toBe(0);
    });
  });

  describe("given the count shrinks below the step", () => {
    it("wraps the step into the new count", () => {
      const { result, rerender } = renderHook(
        ({ count }) => useRandomStep(count, { ...OPTIONS, random: () => 0 }),
        { initialProps: { count: 4 } },
      );

      act(() => vi.advanceTimersByTime(4000 * 3));
      rerender({ count: 2 });

      expect(result.current).toBe(1);
    });
  });

  describe("given the visitor stopped the movement", () => {
    afterEach(() => setMotionPaused(false));

    it("stands still until it is started again, then goes on", () => {
      setMotionPaused(true);
      const { result } = renderHook(() =>
        useRandomStep(3, { ...OPTIONS, random: () => 0 }),
      );

      act(() => vi.advanceTimersByTime(20_000));
      expect(result.current).toBe(0);

      act(() => setMotionPaused(false));
      act(() => vi.advanceTimersByTime(OPTIONS.minMs));
      expect(result.current).toBe(1);
    });
  });
});
