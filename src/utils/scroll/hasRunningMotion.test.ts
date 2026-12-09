import { describe, expect, it } from "vitest";

import { hasRunningMotion } from "./hasRunningMotion";

const withAnimations = (
  animations: { playState: string; endTime: number }[],
): Element => {
  const element = document.createElement("div");

  element.getAnimations = (() =>
    animations.map(({ playState, endTime }) => ({
      playState,
      effect: { getComputedTiming: () => ({ endTime }) },
    }))) as never;

  return element;
};

describe("hasRunningMotion()", () => {
  describe("given a running animation that ends", () => {
    it("is true", () => {
      expect(
        hasRunningMotion(
          withAnimations([{ playState: "running", endTime: 300 }]),
        ),
      ).toBe(true);
    });
  });

  describe("given only a loop or finished animations", () => {
    it("is false", () => {
      expect(
        hasRunningMotion(
          withAnimations([
            { playState: "running", endTime: Number.POSITIVE_INFINITY },
            { playState: "finished", endTime: 300 },
          ]),
        ),
      ).toBe(false);
    });
  });

  describe("given a browser that cannot say", () => {
    it("is false", () => {
      const element = document.createElement("div");

      Object.defineProperty(element, "getAnimations", { value: undefined });

      expect(hasRunningMotion(element)).toBe(false);
    });
  });
});
