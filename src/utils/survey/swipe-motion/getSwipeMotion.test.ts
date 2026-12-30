import { describe, expect, it } from "vitest";

import { getSwipeMotion } from "./getSwipeMotion";

describe("getSwipeMotion()", () => {
  it("is one for a card, whoever asks, and another for another card", () => {
    const card = document.createElement("div");
    const motion = getSwipeMotion(card);

    expect(getSwipeMotion(card)).toBe(motion);
    expect(getSwipeMotion(document.createElement("div"))).not.toBe(motion);
  });
});
