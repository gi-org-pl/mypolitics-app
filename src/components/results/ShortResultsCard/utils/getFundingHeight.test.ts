import { describe, expect, it } from "vitest";

import { getFundingHeight } from "./getFundingHeight";

describe("getFundingHeight()", () => {
  it.each([
    ["no programme", 0, 0],
    ["one programme", 1, 80],
    ["two programmes, one above the other", 2, 140],
  ])("returns the height of the block of %s", (_, programmes, height) => {
    expect(getFundingHeight(programmes)).toBe(height);
  });
});
