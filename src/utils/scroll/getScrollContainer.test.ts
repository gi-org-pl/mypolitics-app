import { afterEach, describe, expect, it } from "vitest";

import { getScrollContainer } from "./getScrollContainer";

const makeScrolling = (element: HTMLElement, scrollHeight: number) => {
  element.style.overflowY = "auto";
  Object.defineProperty(element, "scrollHeight", { value: scrollHeight });
  Object.defineProperty(element, "clientHeight", { value: 100 });
};

describe("getScrollContainer()", () => {
  afterEach(() => document.body.replaceChildren());

  describe("given an element in the page", () => {
    it("is the page", () => {
      const element = document.createElement("button");

      document.body.append(element);

      expect(getScrollContainer(element)).toBe(
        document.scrollingElement ?? document.documentElement,
      );
    });
  });

  describe("given an element in a box that scrolls its content", () => {
    it("is that box", () => {
      const box = document.createElement("div");
      const element = document.createElement("button");

      makeScrolling(box, 400);
      box.append(element);
      document.body.append(box);

      expect(getScrollContainer(element)).toBe(box);
    });
  });

  describe("given a box that could scroll but has nothing to scroll", () => {
    it("is passed over for the page", () => {
      const box = document.createElement("div");
      const element = document.createElement("button");

      makeScrolling(box, 100);
      box.append(element);
      document.body.append(box);

      expect(getScrollContainer(element)).toBe(
        document.scrollingElement ?? document.documentElement,
      );
    });
  });
});
