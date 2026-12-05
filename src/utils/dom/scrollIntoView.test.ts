import { describe, expect, it, vi } from "vitest";

import { scrollIntoView } from "./scrollIntoView";

describe("scrollIntoView()", () => {
  describe("given an element", () => {
    it("scrolls it into view only as far as needed", () => {
      const element = document.createElement("div");
      element.scrollIntoView = vi.fn();

      scrollIntoView(element);

      expect(element.scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
    });
  });

  describe("given no element, or a browser without the method", () => {
    it("does nothing", () => {
      const element = document.createElement("div");
      Object.defineProperty(element, "scrollIntoView", { value: undefined });

      expect(() => scrollIntoView(null)).not.toThrow();
      expect(() => scrollIntoView(element)).not.toThrow();
    });
  });
});
