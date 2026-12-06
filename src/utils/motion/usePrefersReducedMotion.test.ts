import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// A media query list whose answer a test changes.
const stubMatchMedia = (initial: boolean) => {
  const state = { matches: initial };
  const listeners = new Set<() => void>();
  const list = {
    get matches() {
      return state.matches;
    },
    addEventListener: (_: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) =>
      listeners.delete(listener),
  };

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => list),
  );

  return {
    listeners,
    change: (matches: boolean) => {
      state.matches = matches;
      for (const listener of listeners) listener();
    },
  };
};

describe("usePrefersReducedMotion()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a taker who asked for less movement", () => {
    it("is true", () => {
      stubMatchMedia(true);

      const { result } = renderHook(() => usePrefersReducedMotion());

      expect(result.current).toBe(true);
    });
  });

  describe("given a taker who asked for nothing", () => {
    it("is false", () => {
      stubMatchMedia(false);

      const { result } = renderHook(() => usePrefersReducedMotion());

      expect(result.current).toBe(false);
    });
  });

  describe("when the taker changes the setting", () => {
    it("follows it", () => {
      const media = stubMatchMedia(false);
      const { result } = renderHook(() => usePrefersReducedMotion());

      act(() => media.change(true));

      expect(result.current).toBe(true);
    });
  });

  describe("when the component goes away", () => {
    it("stops listening", () => {
      const media = stubMatchMedia(false);
      const { unmount } = renderHook(() => usePrefersReducedMotion());

      unmount();

      expect(media.listeners.size).toBe(0);
    });
  });

  describe("given nothing that can say what the taker asked for", () => {
    it("is true", () => {
      vi.stubGlobal("matchMedia", undefined);

      const { result } = renderHook(() => usePrefersReducedMotion());

      expect(result.current).toBe(true);
    });
  });
});
