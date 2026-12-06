import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useOrientationShift } from "./useOrientationShift";

describe("useOrientationShift()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("at rest", () => {
    it("starts at the step, still and dimmed", () => {
      const { result } = renderHook(() => useOrientationShift(2));

      expect(result.current).toEqual({
        offset: 2,
        isShifting: false,
        isLit: false,
      });
    });
  });

  describe("when the step moves on", () => {
    it("moves from the old place for 500 ms, then stands at the new one", () => {
      const { result, rerender } = renderHook(
        ({ step }) => useOrientationShift(step),
        { initialProps: { step: 0 } },
      );

      rerender({ step: 1 });
      expect(result.current).toEqual({
        offset: 0,
        isShifting: true,
        isLit: true,
      });

      act(() => vi.advanceTimersByTime(500));
      expect(result.current).toMatchObject({ offset: 1, isShifting: false });
    });

    it("moves for the duration it is given", () => {
      const { result, rerender } = renderHook(
        ({ step }) => useOrientationShift(step, 900),
        { initialProps: { step: 0 } },
      );

      rerender({ step: 1 });
      act(() => vi.advanceTimersByTime(899));
      expect(result.current.isShifting).toBe(true);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toMatchObject({ offset: 1, isShifting: false });
    });

    it("stays in full colour 300 ms after it has moved", () => {
      const { result, rerender } = renderHook(
        ({ step }) => useOrientationShift(step),
        { initialProps: { step: 0 } },
      );

      rerender({ step: 1 });
      act(() => vi.advanceTimersByTime(500));
      expect(result.current.isLit).toBe(true);

      act(() => vi.advanceTimersByTime(299));
      expect(result.current.isLit).toBe(true);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current.isLit).toBe(false);
    });
  });
});
