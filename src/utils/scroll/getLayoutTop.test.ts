import { afterEach, describe, expect, it, vi } from "vitest";

import { getLayoutTop } from "./getLayoutTop";

const placeAt = (element: Element, top: number) => {
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
};

describe("getLayoutTop()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  describe("given an element that does not move", () => {
    it("is the top of its box", () => {
      const element = document.createElement("div");

      document.body.append(element);
      placeAt(element, 120);

      expect(getLayoutTop(element)).toBe(120);
    });
  });

  describe("given an element sliding down by 30 px to its place", () => {
    it("leaves the slide out", () => {
      const element = document.createElement("div");

      document.body.append(element);
      element.style.transform = "translateY(30px)";
      placeAt(element, 150);
      vi.stubGlobal(
        "DOMMatrix",
        class {
          m42 = 30;
        },
      );

      expect(getLayoutTop(element)).toBe(120);
    });
  });
});
