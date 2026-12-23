import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useStableCallback } from "./useStableCallback";

describe("useStableCallback()", () => {
  describe("given a new callback on every render", () => {
    it("returns the same function", () => {
      const { result, rerender } = renderHook(() =>
        useStableCallback(() => undefined),
      );
      const first = result.current;

      rerender();

      expect(result.current).toBe(first);
    });

    it("calls the callback of the last render, with the arguments, and returns its result", () => {
      const older = vi.fn(() => "older");
      const newer = vi.fn((text: string) => `newer ${text}`);
      const { result, rerender } = renderHook(
        ({ callback }) => useStableCallback(callback),
        { initialProps: { callback: older as (text: string) => string } },
      );

      rerender({ callback: newer });

      expect(result.current("text")).toBe("newer text");
      expect(older).not.toHaveBeenCalled();
    });
  });
});
