import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useExampleAdvance } from "./useExampleAdvance";

const stubReducedMotion = (isReduced: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: isReduced })),
  );

describe("useExampleAdvance()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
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

  describe("under reduced motion", () => {
    it("never moves by itself", () => {
      stubReducedMotion(true);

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
