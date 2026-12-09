import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useEditorLoop } from "./useEditorLoop";

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useEditorLoop()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given it plays", () => {
    it("goes through one run in 4.5 s and starts again", () => {
      const { result } = renderHook(() => useEditorLoop(true));

      expect(result.current).toBe("rest");
      advance(800);
      expect(result.current).toBe("lift");
      advance(150);
      expect(result.current).toBe("over");
      advance(650);
      expect(result.current).toBe("dropped");
      advance(2599);
      expect(result.current).toBe("dropped");
      advance(1);
      expect(result.current).toBe("rest");
      advance(300);
      expect(result.current).toBe("rest");
      advance(800);
      expect(result.current).toBe("lift");
    });
  });

  describe("given it does not play", () => {
    it("stays at the rest", () => {
      const { result } = renderHook(() => useEditorLoop(false));

      advance(10_000);

      expect(result.current).toBe("rest");
    });
  });

  describe("when it stops in the middle and plays again", () => {
    it("stays on its step while stopped and goes on from there", () => {
      const { result, rerender } = renderHook(
        ({ isPlaying }) => useEditorLoop(isPlaying),
        { initialProps: { isPlaying: true } },
      );

      // Each step is timed once the one before it is drawn.
      advance(800);
      advance(150);
      expect(result.current).toBe("over");

      rerender({ isPlaying: false });
      advance(10_000);
      expect(result.current).toBe("over");

      rerender({ isPlaying: true });
      advance(650);
      expect(result.current).toBe("dropped");
    });
  });
});
