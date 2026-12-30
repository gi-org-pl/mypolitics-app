import { beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";

import { drawSwipeGlow } from "./drawSwipeGlow";
import { drawSwipeSides } from "./drawSwipeSides";
import { getStillSwipeGlow } from "./getStillSwipeGlow";

vi.mock("./drawSwipeGlow");

describe("drawSwipeSides()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("draws the colour of each side on the canvas", () => {
    const canvas = document.createElement("canvas");

    drawSwipeSides(canvas);

    expect(drawSwipeGlow).toHaveBeenCalledExactlyOnceWith(
      [canvas],
      SWIPE_DIRECTIONS.map((direction) => getStillSwipeGlow(direction, 1)),
    );
  });

  it("draws nothing without a canvas", () => {
    drawSwipeSides(null);

    expect(drawSwipeGlow).not.toHaveBeenCalled();
  });
});
