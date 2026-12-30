import { describe, expect, it } from "vitest";

import { sumCounts } from "./sumCounts";

describe("sumCounts()", () => {
  it("adds the counts, none to zero", () => {
    expect(sumCounts([1, 2, 3])).toBe(6);
    expect(sumCounts([])).toBe(0);
  });
});
