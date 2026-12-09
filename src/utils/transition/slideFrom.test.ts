import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { slideFrom } from "./slideFrom";

describe("slideFrom()", () => {
  let element: HTMLElement;

  beforeEach(() => {
    element = document.createElement("div");
    element.animate = vi.fn() as never;
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  describe("given a part that moved up by 120 px", () => {
    it("moves it from its old place to the new one by a translation", () => {
      expect(slideFrom(element, 0, 120)).toBe(true);
      expect(element.animate).toHaveBeenCalledWith(
        [
          { transform: "translate(0px, 120px)" },
          { transform: "translate(0, 0)" },
        ],
        { duration: 300, easing: "ease-in-out" },
      );
    });
  });

  describe("given the pace of the place the part is in", () => {
    it("moves it over that time", () => {
      expect(slideFrom(element, 0, -40, 800)).toBe(true);
      expect(element.animate).toHaveBeenCalledWith(
        [
          { transform: "translate(0px, -40px)" },
          { transform: "translate(0, 0)" },
        ],
        { duration: 800, easing: "ease-in-out" },
      );
    });
  });

  describe("given a part that moved by less than a pixel", () => {
    it("does not move it", () => {
      expect(slideFrom(element, 0.4, -0.6)).toBe(false);
      expect(element.animate).not.toHaveBeenCalled();
    });
  });

  describe("given reduced motion", () => {
    it("does not move it", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );

      expect(slideFrom(element, 0, 120)).toBe(false);
      expect(element.animate).not.toHaveBeenCalled();
    });
  });
});
