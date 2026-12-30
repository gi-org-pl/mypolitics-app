import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { loopingMotionStore } from "./loopingMotionStore";
import { subscribeToLoopingMotion } from "./subscribeToLoopingMotion";
import { useLoopingMotion } from "./useLoopingMotion";

describe("useLoopingMotion()", () => {
  describe("given a place that moves by itself", () => {
    it("counts for as long as it is on the page", () => {
      const first = renderHook(() => useLoopingMotion(true));
      const second = renderHook(() => useLoopingMotion(true));

      expect(loopingMotionStore.count).toBe(2);

      first.unmount();
      expect(loopingMotionStore.count).toBe(1);

      second.unmount();
      expect(loopingMotionStore.count).toBe(0);
    });

    it("tells those who follow the number", () => {
      const onChange = vi.fn();
      const unsubscribe = subscribeToLoopingMotion(onChange);

      renderHook(() => useLoopingMotion(true)).unmount();
      unsubscribe();
      renderHook(() => useLoopingMotion(true));

      expect(onChange).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the place stops or starts moving by itself", () => {
    it("counts only while it does", () => {
      const { rerender } = renderHook(
        ({ isLooping }) => useLoopingMotion(isLooping),
        { initialProps: { isLooping: false } },
      );

      expect(loopingMotionStore.count).toBe(0);

      rerender({ isLooping: true });
      expect(loopingMotionStore.count).toBe(1);

      rerender({ isLooping: false });
      expect(loopingMotionStore.count).toBe(0);
    });
  });
});
