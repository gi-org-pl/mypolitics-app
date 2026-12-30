import { describe, expect, it } from "vitest";

import { SWIPE_BACK_SPRING } from "@/constants/survey-swipe";

import { stepSpring } from "./stepSpring";

const run = (frames: number, seconds: number) => {
  const positions: number[] = [];
  let state = { position: 80, velocity: 0 };

  for (let frame = 0; frame < frames; frame += 1) {
    state = stepSpring(state, 0, SWIPE_BACK_SPRING, seconds);
    positions.push(state.position);
  }

  return positions;
};

describe("stepSpring()", () => {
  it("swings a little past the middle and comes to rest in it", () => {
    const positions = run(60, 1 / 60);

    expect(Math.min(...positions)).toBeLessThan(-2);
    expect(Math.min(...positions)).toBeGreaterThan(-20);
    expect(positions[59]).toBeCloseTo(0, 0);
  });

  it("is not thrown by a slow frame", () => {
    expect(run(1, 0.25)[0]).toBeCloseTo(run(15, 1 / 60)[14], 0);
  });
});
