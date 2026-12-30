import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { setMotionPaused } from "./setMotionPaused";
import { useIsMotionReduced } from "./useIsMotionReduced";

const Probe = () => String(useIsMotionReduced());

describe("useIsMotionReduced()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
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

  describe("when the setting of the browser changes", () => {
    it("follows it while the person has not chosen", () => {
      const change = stubReducedMotion(false);
      const { result } = renderHook(() => useIsMotionReduced());

      act(() => change(true));
      expect(result.current).toBe(true);

      act(() => change(false));
      expect(result.current).toBe(false);
    });

    it("stays with what the person chose", () => {
      const change = stubReducedMotion(true);
      const { result } = renderHook(() => useIsMotionReduced());

      act(() => setMotionPaused(false));
      expect(result.current).toBe(false);

      act(() => change(false));
      act(() => change(true));
      expect(result.current).toBe(false);
    });
  });

  describe("given the prerender", () => {
    it("is true", () => {
      expect(renderToString(createElement(Probe))).toBe("true");
    });
  });
});
