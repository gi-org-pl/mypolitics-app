import { describe, expect, it } from "vitest";

import { canSwipeVertically } from "./canSwipeVertically";

describe("canSwipeVertically()", () => {
  it.each([
    ["in sight", { top: 90, bottom: 600 }, true, true],
    ["that ends below the screen", { top: 20, bottom: 760 }, false, true],
    ["scrolled to its end", { top: -120, bottom: 630 }, true, false],
  ])("tells a swipe of a card %s from a scroll", (_, edges, up, down) => {
    expect(canSwipeVertically("up", edges, 640)).toBe(up);
    expect(canSwipeVertically("down", edges, 640)).toBe(down);
  });
});
