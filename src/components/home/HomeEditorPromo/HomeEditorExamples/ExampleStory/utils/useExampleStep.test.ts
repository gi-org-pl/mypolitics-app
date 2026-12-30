import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { STORY_STEP_MS } from "../ExampleStory.constants";
import { useExampleStep } from "./useExampleStep";

const renderStep = (isPlaying = true) => {
  const onEnd = vi.fn();
  const { result, rerender } = renderHook(
    (playing: boolean) => useExampleStep(playing, onEnd),
    { initialProps: isPlaying },
  );

  return { result, rerender, onEnd };
};

const play = (steps: number) => {
  for (let step = 0; step < steps; step += 1) {
    act(() => {
      vi.advanceTimersByTime(STORY_STEP_MS);
    });
  }
};

describe("useExampleStep()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.useRealTimers();
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  it("goes from the first step to the last and reports the end once", () => {
    const { result, onEnd } = renderStep();

    expect(result.current).toBe(0);
    play(2);
    expect(result.current).toBe(2);
    expect(onEnd).not.toHaveBeenCalled();

    play(5);
    expect(result.current).toBe(3);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  describe("given a story that is not playing", () => {
    it("stays where it is and goes on from there", () => {
      const { result, rerender } = renderStep();

      play(1);
      rerender(false);
      play(5);
      expect(result.current).toBe(1);

      rerender(true);
      play(1);
      expect(result.current).toBe(2);
    });
  });

  describe("given reduced motion", () => {
    it("is at the last step from the start", () => {
      stubReducedMotion(true);

      const { result, onEnd } = renderStep(false);

      expect(result.current).toBe(3);
      expect(onEnd).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the visitor stops the movement", () => {
    it("shows the whole story at once, also after movement is allowed again", () => {
      const { result } = renderStep();

      play(1);
      act(() => setMotionPaused(true));
      expect(result.current).toBe(3);

      act(() => setMotionPaused(false));
      expect(result.current).toBe(3);
    });
  });
});
