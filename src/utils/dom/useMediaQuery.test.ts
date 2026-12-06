import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useMediaQuery } from "./useMediaQuery";

// A stand-in for window.matchMedia whose answer a test can change.
const mockMatchMedia = (matches: boolean) => {
  const listeners = new Set<() => void>();
  const state = { matches };

  vi.stubGlobal(
    "matchMedia",
    vi.fn((media: string) => ({
      media,
      get matches() {
        return state.matches;
      },
      addEventListener: (_: string, listener: () => void) =>
        listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) =>
        listeners.delete(listener),
    })),
  );

  return {
    listeners,
    change: (next: boolean) => {
      state.matches = next;
      for (const listener of listeners) listener();
    },
  };
};

describe("useMediaQuery()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a query that matches", () => {
    it("returns true", () => {
      mockMatchMedia(true);

      expect(
        renderHook(() => useMediaQuery("(max-width: 767px)")).result.current,
      ).toBe(true);
    });
  });

  describe("where the browser cannot tell", () => {
    it("does not match", () => {
      vi.stubGlobal("matchMedia", undefined);

      expect(
        renderHook(() => useMediaQuery("(max-width: 767px)")).result.current,
      ).toBe(false);
    });
  });

  describe("when the answer changes", () => {
    it("follows it, and stops listening when left", () => {
      const media = mockMatchMedia(false);
      const { result, unmount } = renderHook(() =>
        useMediaQuery("(max-width: 767px)"),
      );

      expect(result.current).toBe(false);

      act(() => media.change(true));

      expect(result.current).toBe(true);

      unmount();

      expect(media.listeners.size).toBe(0);
    });
  });
});
