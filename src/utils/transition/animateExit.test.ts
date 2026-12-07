import { afterEach, describe, expect, it, vi } from "vitest";

import { animateExit } from "./animateExit";

describe("animateExit()", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given an element that is leaving its list", () => {
    it("takes it out of the flow where it stands and fades it out", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false })),
      );

      const element = document.createElement("li");

      element.animate = vi.fn() as never;
      Object.defineProperty(element, "offsetTop", { value: 40 });

      animateExit(element);

      expect(element.style.position).toBe("absolute");
      expect(element.style.top).toBe("40px");
      expect(element.animate).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the element is taken off the page", () => {
    it("does nothing", () => {
      expect(() => animateExit(null)).not.toThrow();
    });
  });
});
