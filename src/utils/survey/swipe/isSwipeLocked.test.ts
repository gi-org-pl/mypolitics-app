import { afterEach, describe, expect, it } from "vitest";

import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";

import { isSwipeLocked } from "./isSwipeLocked";

describe("isSwipeLocked()", () => {
  afterEach(() => document.body.replaceChildren());

  it.each([
    [undefined, false],
    ["false", false],
    ["true", true],
  ])("given a frame locked: %s, answers %s", (locked, isLocked) => {
    const { card, surface } = createSwipeCard();

    if (locked) surface.dataset.locked = locked;

    expect(isSwipeLocked(card)).toBe(isLocked);
  });
});
