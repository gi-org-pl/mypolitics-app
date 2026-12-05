import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useSortableTransition } from "./useSortableTransition";

const matchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = matchMedia;
});

describe("useSortableTransition()", () => {
  describe("given a browser that does not ask for less motion", () => {
    it("slides in 300 ms ease-in-out", () => {
      window.matchMedia = vi.fn(() => ({ matches: false })) as never;

      expect(renderHook(useSortableTransition).result.current).toEqual({
        duration: 300,
        easing: "ease-in-out",
      });
    });
  });

  describe("given a browser that asks for reduced motion", () => {
    it("does not slide", () => {
      window.matchMedia = vi.fn(() => ({ matches: true })) as never;

      expect(renderHook(useSortableTransition).result.current).toBeNull();
    });
  });
});
