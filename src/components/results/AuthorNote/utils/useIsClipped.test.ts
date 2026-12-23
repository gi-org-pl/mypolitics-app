import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { useIsClipped } from "./useIsClipped";

const createText = (scrollHeight: number) => {
  const element = document.createElement("p");
  const size = { scrollHeight };

  Object.defineProperties(element, {
    scrollHeight: { get: () => size.scrollHeight },
    clientHeight: { get: () => 80 },
  });

  return { element, size };
};

describe("useIsClipped", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a text taller than its box", () => {
    it("is clipped, until the box shows all of it", () => {
      const { resize, observers } = mockResizeObserver();
      const { element, size } = createText(120);
      const { result, unmount } = renderHook(() =>
        useIsClipped({ current: element }, "Opis"),
      );

      expect(result.current).toBe(true);

      size.scrollHeight = 80;
      resize(80);
      expect(result.current).toBe(false);

      unmount();
      expect(observers.every(({ isDisconnected }) => isDisconnected)).toBe(
        true,
      );
    });
  });

  describe("given no text", () => {
    it("measures nothing", () => {
      const { observers } = mockResizeObserver();
      const { result } = renderHook(() => useIsClipped({ current: null }, ""));

      expect(result.current).toBe(false);
      expect(observers).toHaveLength(0);
    });
  });
});
