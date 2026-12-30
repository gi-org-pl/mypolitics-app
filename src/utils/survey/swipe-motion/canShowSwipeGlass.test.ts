import { afterEach, describe, expect, it, vi } from "vitest";

import { canShowSwipeGlass } from "./canShowSwipeGlass";

const stubBrowser = ({ asked = "", blur = "backdrop-filter" }) => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((media: string) => ({ matches: media === asked })),
  );
  vi.stubGlobal("CSS", {
    supports: (property: string) => property === blur,
  });
};

describe("canShowSwipeGlass()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each(["backdrop-filter", "-webkit-backdrop-filter"])(
    "is so where the browser has %s",
    (blur) => {
      stubBrowser({ blur });

      expect(canShowSwipeGlass()).toBe(true);
    },
  );

  it.each([
    ["cannot blur", { blur: "none" }],
    [
      "is asked for less transparency",
      { asked: "(prefers-reduced-transparency: reduce)" },
    ],
    ["is asked for less motion", { asked: "(prefers-reduced-motion: reduce)" }],
  ])("is not so where the browser %s", (_, browser) => {
    stubBrowser(browser);

    expect(canShowSwipeGlass()).toBe(false);
  });

  it("is not so where the browser cannot tell", () => {
    stubBrowser({});
    vi.stubGlobal("CSS", undefined);

    expect(canShowSwipeGlass()).toBe(false);
  });
});
