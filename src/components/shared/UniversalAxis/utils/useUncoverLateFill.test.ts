import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useUncoverLateFill } from "./useUncoverLateFill";

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches })),
  );

const createFill = () => {
  const element = document.createElement("div");
  const animate = vi.fn();

  element.animate = animate;

  return { element, animate };
};

describe("useUncoverLateFill()", () => {
  beforeEach(() => stubReducedMotion(false));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a fill that appears in an axis already on screen", () => {
    it("uncovers it from its own end", () => {
      const { result } = renderHook(() => useUncoverLateFill());
      const start = createFill();
      const end = createFill();

      result.current.start(start.element);
      result.current.end(end.element);

      expect(start.animate).toHaveBeenCalledWith(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
        { duration: 300, easing: "ease-in-out" },
      );
      expect(end.animate).toHaveBeenCalledWith(
        [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
        { duration: 300, easing: "ease-in-out" },
      );
    });
  });

  describe("given a fill drawn together with its axis", () => {
    it("leaves it as it is", () => {
      const fill = createFill();

      renderHook(() => {
        const refs = useUncoverLateFill();

        // The ref of a fill drawn in the first render is called before the
        // axis is on screen.
        refs.start(fill.element);

        return refs;
      });

      expect(fill.animate).not.toHaveBeenCalled();
    });
  });

  describe("given reduced motion", () => {
    it("never moves", () => {
      stubReducedMotion(true);
      const { result } = renderHook(() => useUncoverLateFill());
      const fill = createFill();

      result.current.start(fill.element);

      expect(fill.animate).not.toHaveBeenCalled();
    });
  });

  describe("given a fill that leaves, or a browser that cannot animate", () => {
    it("does nothing", () => {
      const { result } = renderHook(() => useUncoverLateFill());

      expect(() => result.current.start(null)).not.toThrow();
      expect(() =>
        result.current.end(document.createElement("div")),
      ).not.toThrow();
    });
  });

  describe("given an axis that is gone", () => {
    it("uncovers nothing", () => {
      const { result, unmount } = renderHook(() => useUncoverLateFill());
      const fill = createFill();
      const { start } = result.current;

      unmount();
      start(fill.element);

      expect(fill.animate).not.toHaveBeenCalled();
    });
  });

  it("keeps the same refs between renders, so a fill on screen is not uncovered again", () => {
    const { result, rerender } = renderHook(() => useUncoverLateFill());
    const refs = result.current;

    rerender();

    expect(result.current).toBe(refs);
  });
});
