import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { shakeCard } from "./shakeCard";

// jsdom animates nothing, so the card tells what it was asked for.
const createCard = () => {
  const card = document.createElement("div");
  const animate = vi.fn();

  Object.defineProperty(card, "animate", { value: animate });

  return { card, animate };
};

describe("shakeCard()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [1, "translateX(8px)"],
    [-1, "translateX(-8px)"],
  ])(
    "moves first to the side of the finger, and ends at rest",
    (side, first) => {
      stubReducedMotion(false);

      const { card, animate } = createCard();

      shakeCard(card, side);

      const [[{ transform }, { duration }]] = animate.mock.calls;

      expect(transform[1]).toBe(first);
      expect(transform.at(-1)).toMatch(/^translateX\(-?0px\)$/);
      expect(duration).toBeLessThan(500);
    },
  );

  it("moves nothing under reduced motion: its outline shows", () => {
    stubReducedMotion(true);

    const { card, animate } = createCard();

    shakeCard(card, 1);

    expect(Object.keys(animate.mock.calls[0][0])).toEqual(["outlineColor"]);
  });
});
