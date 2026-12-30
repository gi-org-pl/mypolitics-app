import { afterEach, describe, expect, it, vi } from "vitest";

import { isApplePlatform } from "./isApplePlatform";

describe("isApplePlatform()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ["macOS", "MacIntel"],
    ["", "iPad"],
    [undefined, "MacIntel"],
  ])("is true for the hint %s and the platform %s", (hint, platform) => {
    vi.stubGlobal("navigator", {
      platform,
      ...(hint !== undefined && { userAgentData: { platform: hint } }),
    });

    expect(isApplePlatform()).toBe(true);
  });

  it.each([
    ["Windows", "Win32"],
    [undefined, "Linux x86_64"],
    ["Android", "MacIntel"],
  ])("is false for the hint %s and the platform %s", (hint, platform) => {
    vi.stubGlobal("navigator", {
      platform,
      ...(hint !== undefined && { userAgentData: { platform: hint } }),
    });

    expect(isApplePlatform()).toBe(false);
  });
});
