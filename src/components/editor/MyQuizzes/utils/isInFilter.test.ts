import { describe, expect, it } from "vitest";

import { isInFilter } from "./isInFilter";

describe("isInFilter()", () => {
  it.each([
    ["draft", "all", true],
    ["unlisted", "published", true],
    ["published", "published", true],
    ["replaced", "published", false],
    ["replaced", "replaced", true],
  ] as const)("given %s and the filter %s says %s", (status, filter, isIn) => {
    expect(isInFilter({ status }, filter)).toBe(isIn);
  });
});
