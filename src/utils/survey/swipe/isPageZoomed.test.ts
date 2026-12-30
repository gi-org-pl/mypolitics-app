import { afterEach, describe, expect, it, vi } from "vitest";

import { isPageZoomed } from "./isPageZoomed";

describe("isPageZoomed()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    [1, false],
    [1.005, false],
    [1.5, true],
  ])("tells of a page seen %f times as large", (scale, isZoomed) => {
    vi.stubGlobal("visualViewport", { scale });

    expect(isPageZoomed()).toBe(isZoomed);
  });

  it("is not so in a browser that cannot tell", () => {
    vi.stubGlobal("visualViewport", null);

    expect(isPageZoomed()).toBe(false);
  });
});
