import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import type { SwipeDirection } from "@/types/survey-swipe";
import type { SwipeGlowControl } from "@/types/survey-swipe-glow";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { createSwipeGlow } from "./createSwipeGlow";
import { drawSwipeGlow } from "./drawSwipeGlow";

vi.mock("./drawSwipeGlow");

const SETTLED_MS = 3000;

const follow = (
  glow: SwipeGlowControl,
  direction: SwipeDirection = "right",
  point = { x: 0, y: 0 },
) => glow.follow({ direction, strength: 0.8, point, tilt: 0, isArmed: false });

const getDrawn = () => vi.mocked(drawSwipeGlow).mock.lastCall?.[1] ?? [];

describe("createSwipeGlow()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
    vi.stubGlobal("innerWidth", 400);
    vi.stubGlobal("innerHeight", 800);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("runs after the card, and comes level with it", () => {
    const glow = createSwipeGlow();

    follow(glow);
    vi.advanceTimersByTime(60);

    const [{ density: early }] = getDrawn();

    vi.advanceTimersByTime(SETTLED_MS);

    const [settled] = getDrawn();

    expect(settled.direction).toBe("right");
    expect(settled.density).toBeGreaterThan(early);
  });

  it.each([
    ["right", { x: 0, y: 200 }],
    ["up", { x: 100, y: 0 }],
  ] as const)("comes to the finger along the side: %s", (direction, point) => {
    const glow = createSwipeGlow();

    follow(glow, direction);
    follow(glow, direction, point);
    vi.advanceTimersByTime(SETTLED_MS);

    expect(getDrawn()[0].place).toBeCloseTo(0.25, 1);
  });

  it("goes further from the threshold on", () => {
    const glow = createSwipeGlow();

    follow(glow);
    vi.advanceTimersByTime(SETTLED_MS);

    const [{ reach }] = getDrawn();

    glow.follow({
      direction: "right",
      strength: 0.8,
      point: { x: 0, y: 0 },
      tilt: 0,
      isArmed: true,
    });
    vi.advanceTimersByTime(SETTLED_MS);

    expect(getDrawn()[0].reach).toBeGreaterThan(reach);
  });

  it("leans over to where the finger is heading, without a jump", () => {
    const glow = createSwipeGlow();
    const slant = (tilt: number) =>
      glow.follow({
        direction: "right",
        strength: 0.8,
        point: { x: 0, y: 0 },
        tilt,
        isArmed: false,
      });

    slant(-1);
    vi.advanceTimersByTime(SETTLED_MS);
    slant(1);
    vi.advanceTimersByTime(50);
    expect(getDrawn()[0].tilt).toBeLessThan(0);

    vi.advanceTimersByTime(SETTLED_MS);
    expect(getDrawn()[0].tilt).toBeCloseTo(1, 1);
  });

  it("ebbs from the side that is left, and then from the page", () => {
    const glow = createSwipeGlow();

    follow(glow, "right");
    vi.advanceTimersByTime(200);
    follow(glow, "left");
    vi.advanceTimersByTime(60);

    expect(getDrawn().map(({ direction }) => direction)).toEqual([
      "right",
      "left",
    ]);

    glow.ebb();
    vi.advanceTimersByTime(SETTLED_MS);
    expect(getDrawn()).toEqual([]);

    const { length } = vi.mocked(drawSwipeGlow).mock.calls;

    vi.advanceTimersByTime(SETTLED_MS);
    expect(drawSwipeGlow).toHaveBeenCalledTimes(length);
  });

  it("stands still under reduced motion", () => {
    stubReducedMotion(true);

    const glow = createSwipeGlow();

    follow(glow);
    vi.advanceTimersByTime(60);

    const [{ density, ...early }] = getDrawn();

    vi.advanceTimersByTime(SETTLED_MS);

    const [{ density: settled, ...late }] = getDrawn();

    expect(settled).toBeGreaterThan(density);
    expect(late).toEqual(early);
  });

  it("shows all four sides as a picture, until it is cleared", () => {
    const glow = createSwipeGlow();

    glow.showAll();
    expect(getDrawn().map(({ direction }) => direction)).toEqual(
      SWIPE_DIRECTIONS,
    );

    glow.clear();
    expect(getDrawn()).toEqual([]);
  });
});
