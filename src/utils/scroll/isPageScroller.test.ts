import { describe, expect, it } from "vitest";

import { isPageScroller } from "./isPageScroller";

describe("isPageScroller()", () => {
  describe("given the root of the page or its body", () => {
    it("is true", () => {
      expect(isPageScroller(document.documentElement)).toBe(true);
      expect(isPageScroller(document.body)).toBe(true);
    });
  });

  describe("given a box in the page", () => {
    it("is false", () => {
      expect(isPageScroller(document.createElement("div"))).toBe(false);
    });
  });
});
