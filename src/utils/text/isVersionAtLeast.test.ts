import { describe, expect, it } from "vitest";

import { isVersionAtLeast } from "./isVersionAtLeast";

describe("isVersionAtLeast", () => {
  it.each([
    ["4.72.0", "4.72.0", true],
    ["4.72.1", "4.72.0", true],
    ["4.80.0", "4.72.3", true],
    ["5.0.0", "4.99.99", true],
    ["v4.72.0", "4.72.0", true],
    ["4.72.0-rc.1", "4.72.0", true],
    ["4.71.9", "4.72.0", false],
    ["3.99.0", "4.0.0", false],
    ["4.72", "4.72.0", false],
    ["", "4.72.0", false],
    ["4.72.0", "next", false],
  ])(
    "given %s against %s, then it answers %s",
    (version, minimum, expected) => {
      expect(isVersionAtLeast(version, minimum)).toBe(expected);
    },
  );
});
