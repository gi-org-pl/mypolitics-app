import { describe, expect, it, vi } from "vitest";

import { getHeightAnimations } from "./getHeightAnimations";

interface AnimationStub {
  playState: string;
  effect: { getKeyframes?: () => Record<string, unknown>[] } | null;
}

const createAnimation = (
  properties: string[],
  playState = "running",
): AnimationStub => ({
  playState,
  effect: {
    getKeyframes: () => [
      Object.fromEntries([
        ["offset", 0],
        ["easing", "ease"],
        ...properties.map((property) => [property, "0px"]),
      ]),
      Object.fromEntries([
        ["offset", 1],
        ["easing", "ease"],
        ...properties.map((property) => [property, "10px"]),
      ]),
    ],
  },
});

const createElement = (animations: AnimationStub[]) => {
  const element = document.createElement("div");
  const getAnimations = vi.fn(() => animations);

  element.getAnimations = getAnimations as never;

  return { element, getAnimations };
};

describe("getHeightAnimations()", () => {
  describe("given an element with nothing moving inside", () => {
    it("finds none", () => {
      expect(getHeightAnimations(createElement([]).element)).toEqual([]);
    });

    it("asks for the animations of everything inside the element", () => {
      const { element, getAnimations } = createElement([]);

      getHeightAnimations(element);

      expect(getAnimations).toHaveBeenCalledWith({ subtree: true });
    });
  });

  describe("given something inside that moves a height", () => {
    it.each([
      ["height"],
      ["minHeight"],
      ["maxHeight"],
      ["blockSize"],
      ["minBlockSize"],
      ["maxBlockSize"],
      ["gridTemplateRows"],
    ])("finds the animation of %s", (property) => {
      const animation = createAnimation([property]);
      const { element } = createElement([animation]);

      expect(getHeightAnimations(element)).toEqual([animation]);
    });

    it("finds only that one among several things that move", () => {
      const animation = createAnimation(["opacity", "gridTemplateRows"]);
      const { element } = createElement([
        createAnimation(["opacity", "translate"]),
        animation,
      ]);

      expect(getHeightAnimations(element)).toEqual([animation]);
    });
  });

  describe("given something inside that moves, but no height", () => {
    it("finds none for a slide, a fade and a change of colour", () => {
      const { element } = createElement([
        createAnimation(["translate", "opacity"]),
        createAnimation(["backgroundColor"]),
        createAnimation(["clipPath"]),
        createAnimation(["width"]),
      ]);

      expect(getHeightAnimations(element)).toEqual([]);
    });
  });

  describe("given an animation of a height that is not running", () => {
    it.each([["paused"], ["finished"], ["idle"]])(
      "finds none while it is %s",
      (playState) => {
        const { element } = createElement([
          createAnimation(["height"], playState),
        ]);

        expect(getHeightAnimations(element)).toEqual([]);
      },
    );
  });

  describe("given an animation that names no properties", () => {
    it("finds none for one without an effect, and for an effect without keyframes", () => {
      const { element } = createElement([
        { playState: "running", effect: null },
        { playState: "running", effect: {} },
      ]);

      expect(getHeightAnimations(element)).toEqual([]);
    });
  });

  describe("given a browser that cannot say what it is animating", () => {
    it("finds none", () => {
      expect(getHeightAnimations(document.createElement("div"))).toEqual([]);
    });
  });
});
