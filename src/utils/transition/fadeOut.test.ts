import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { fadeOut } from "./fadeOut";

describe("fadeOut()", () => {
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
    it("takes the element to transparent in the 150 ms of an exit, and keeps it so", () => {
      fadeOut(element);

      expect(element.animate).toHaveBeenCalledWith(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 150, easing: "ease-in-out", fill: "forwards" },
      );
    });
  });

  describe("given the visitor stopped the motion on the site", () => {
    it("hides the element at once", () => {
      setMotionPaused(true);

      fadeOut(element);

      expect(element.animate).not.toHaveBeenCalled();
      expect(element.style.opacity).toBe("0");
    });
  });
});
