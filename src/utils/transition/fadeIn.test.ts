import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { fadeIn } from "./fadeIn";

describe("fadeIn()", () => {
  let element: HTMLElement;

  beforeEach(() => {
    element = document.createElement("div");
    element.animate = vi.fn() as never;
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given motion allowed", () => {
    it("brings the element in from transparent over 300 ms, eased out", () => {
      fadeIn(element);

      expect(element.animate).toHaveBeenCalledWith(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 300, easing: "ease-out" },
      );
    });
  });

  describe("given reduced motion", () => {
    it("leaves the element as it is", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );

      fadeIn(element);

      expect(element.animate).not.toHaveBeenCalled();
    });
  });

  describe("given a browser that cannot animate", () => {
    it("does nothing", () => {
      const plain = document.createElement("div");

      Object.defineProperty(plain, "animate", { value: undefined });

      expect(() => fadeIn(plain)).not.toThrow();
    });
  });
});
