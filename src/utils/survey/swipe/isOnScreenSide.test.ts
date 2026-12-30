import { afterEach, describe, expect, it, vi } from "vitest";

import { isOnScreenSide } from "./isOnScreenSide";

describe("isOnScreenSide()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [10, true],
    [30, false],
    [200, false],
    [360, false],
    [380, true],
  ])("tells of a finger at %i px of 390", (x, isOnSide) => {
    vi.stubGlobal("innerWidth", 390);

    expect(isOnScreenSide(x)).toBe(isOnSide);
  });
});
