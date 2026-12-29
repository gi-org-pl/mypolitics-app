import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useArrival } from "./useArrival";

describe("useArrival", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    it("is not there in the first frame, and is from the next one", () => {
      const frames: FrameRequestCallback[] = [];
      stubReducedMotion(false);
      vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) =>
        frames.push(frame),
      );

      const { result } = renderHook(useArrival);

      expect(result.current).toBe(false);
      act(() => {
        for (const frame of frames) frame(0);
      });
      expect(result.current).toBe(true);
    });
  });

  describe("given reduced motion", () => {
    it("is there at once", () => {
      stubReducedMotion(true);
      vi.stubGlobal("requestAnimationFrame", () => 1);

      expect(renderHook(useArrival).result.current).toBe(true);
    });
  });
});
