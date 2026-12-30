import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useSortableTransition } from "./useSortableTransition";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useSortableTransition()", () => {
  describe("given a browser that does not ask for less motion", () => {
    it("slides in 300 ms ease-in-out", () => {
      stubReducedMotion(false);

      expect(renderHook(useSortableTransition).result.current).toEqual({
        duration: 300,
        easing: "ease-in-out",
      });
    });
  });

  describe("given a browser that asks for reduced motion", () => {
    it("does not slide", () => {
      stubReducedMotion(true);

      expect(renderHook(useSortableTransition).result.current).toBeNull();
    });
  });
});
