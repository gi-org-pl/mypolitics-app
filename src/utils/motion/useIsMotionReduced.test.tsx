import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "./setMotionPaused";
import { useIsMotionReduced } from "./useIsMotionReduced";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

const Probe = () => String(useIsMotionReduced());

describe("useIsMotionReduced()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given motion allowed and nothing stopped", () => {
    it("is false", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useIsMotionReduced());

      expect(result.current).toBe(false);
    });
  });

  describe("given the visitor asked the system for less motion", () => {
    it("is true", () => {
      stubReducedMotion(true);

      const { result } = renderHook(() => useIsMotionReduced());

      expect(result.current).toBe(true);
    });
  });

  describe("when the visitor stops the movement and starts it again", () => {
    it("follows at once", () => {
      stubReducedMotion(false);

      const { result } = renderHook(() => useIsMotionReduced());

      act(() => setMotionPaused(true));
      expect(result.current).toBe(true);

      act(() => setMotionPaused(false));
      expect(result.current).toBe(false);
    });
  });

  describe("given the prerender", () => {
    it("is true", () => {
      expect(renderToString(createElement(Probe))).toBe("true");
    });
  });
});
