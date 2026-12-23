import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  NOTHING_MOVED,
  RESULT_ARROWS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useWalk } from "./useWalk";

const [FIRST, , SECOND] = RESULT_ARROWS;

describe("useWalk", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("goes from the centre along one category after another, once", () => {
    const { result } = renderHook(() => useWalk(RESULT_ARROWS));

    expect(result.current).toMatchObject({
      isWalking: true,
      point: { x: 0, y: 0 },
      aheadIds: [FIRST.categoryId, SECOND.categoryId],
    });

    act(() => vi.advanceTimersByTime(400));

    expect(result.current).toMatchObject({
      isWalking: true,
      point: SECOND.from,
      aheadIds: [SECOND.categoryId],
    });

    act(() => vi.advanceTimersByTime(600));

    expect(result.current).toMatchObject({ isWalking: false, aheadIds: [] });
    expect(vi.getTimerCount()).toBe(0);
  });

  describe("given a quiz of many categories", () => {
    it("walks the whole way in under five seconds", () => {
      const arrows = Array.from({ length: 20 }, (_, index) => ({
        ...FIRST,
        categoryId: `${index}`,
      }));
      const { result } = renderHook(() => useWalk(arrows));

      for (let step = 0; step < 20; step += 1)
        act(() => vi.advanceTimersByTime(step === 0 ? 350 : 200));

      expect(result.current.isWalking).toBe(false);
    });
  });

  describe("given a result whose answers moved nothing", () => {
    it("has nowhere to go", () => {
      const { result } = renderHook(() => useWalk(NOTHING_MOVED.arrows));

      expect(result.current.isWalking).toBe(false);
    });
  });

  describe("when nothing may move", () => {
    it("is at the result at once", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useWalk(RESULT_ARROWS));

      expect(result.current.isWalking).toBe(false);
      expect(vi.getTimerCount()).toBe(0);
    });
  });
});
