import { describe, expect, it } from "vitest";

import type { SwipeGlowState } from "@/types/survey-swipe-glow";

import { toSwipeGlow } from "./toSwipeGlow";

const createState = (
  strength: number,
  { velocity = 0, surge = 0 } = {},
): SwipeGlowState => ({
  strength: { position: strength, velocity },
  place: { position: 0.4, velocity: 0 },
  tilt: { position: -0.5, velocity: 0 },
  surge: { position: surge, velocity: 0 },
  drift: 2,
});

describe("toSwipeGlow()", () => {
  it("gets denser and spreads all the way", () => {
    const glows = [0, 0.1, 0.4, 0.7, 1].map((strength) =>
      toSwipeGlow("right", createState(strength)),
    );

    expect(glows[0]).toMatchObject({
      density: 0,
      reach: 0,
      place: 0.4,
      tilt: -0.5,
    });
    for (const [index, glow] of glows.slice(1).entries()) {
      expect(glow.density).toBeGreaterThan(glows[index].density);
      expect(glow.reach).toBeGreaterThan(glows[index].reach);
    }
    expect(glows[4].density).toBe(1);
  });

  it("is never denser than full, however far its spring goes", () => {
    expect(toSwipeGlow("up", createState(1.2)).density).toBe(1);
    expect(toSwipeGlow("up", createState(-0.1)).density).toBe(0);
  });

  it("is drawn out by a fast card and spread by the threshold", () => {
    const calm = toSwipeGlow("left", createState(0.6));
    const fast = toSwipeGlow("left", createState(0.6, { velocity: 5 }));
    const armed = toSwipeGlow("left", createState(0.6, { surge: 1 }));

    expect(fast.reach).toBeGreaterThan(calm.reach);
    expect(fast.width).toBeLessThan(calm.width);
    expect(armed.reach).toBeGreaterThan(calm.reach);
    expect(armed.width).toBeGreaterThan(calm.width);
  });
});
