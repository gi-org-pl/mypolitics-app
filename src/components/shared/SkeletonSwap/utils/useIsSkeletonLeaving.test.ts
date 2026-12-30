import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOTION_DURATION_MS } from "@/constants/motion";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useIsSkeletonLeaving } from "./useIsSkeletonLeaving";

const renderLeaving = (isLoading: boolean) =>
  renderHook((props) => useIsSkeletonLeaving(props.isLoading), {
    initialProps: { isLoading },
  });

describe("useIsSkeletonLeaving()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given content that was there from the start", () => {
    it("has no skeleton to take away", () => {
      expect(renderLeaving(false).result.current).toBe(false);
    });
  });

  describe("while the content loads", () => {
    it("is not leaving yet", () => {
      expect(renderLeaving(true).result.current).toBe(false);
    });
  });

  describe("when the content arrives", () => {
    it("is leaving for the time of a fade", () => {
      const { result, rerender } = renderLeaving(true);

      rerender({ isLoading: false });
      act(() => vi.advanceTimersByTime(MOTION_DURATION_MS - 1));
      expect(result.current).toBe(true);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toBe(false);
    });

    it("stops leaving when the content is read again", () => {
      const { result, rerender } = renderLeaving(true);

      rerender({ isLoading: false });
      rerender({ isLoading: true });

      expect(result.current).toBe(false);
    });

    it("is gone at once under reduced motion", () => {
      stubReducedMotion(true);
      const { result, rerender } = renderLeaving(true);

      rerender({ isLoading: false });

      expect(result.current).toBe(false);
    });

    it("is gone at once after the stop-motion button", () => {
      act(() => setMotionPaused(true));
      const { result, rerender } = renderLeaving(true);

      rerender({ isLoading: false });

      expect(result.current).toBe(false);
    });
  });
});
