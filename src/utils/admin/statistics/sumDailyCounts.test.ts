import { describe, expect, it } from "vitest";

import { sumDailyCounts } from "./sumDailyCounts";

describe("sumDailyCounts()", () => {
  it("adds the series day by day", () => {
    expect(
      sumDailyCounts(
        [
          [1, 2, 3],
          [10, 0, 5],
        ],
        3,
      ),
    ).toEqual([11, 2, 8]);
  });

  it("matches a shorter series at the last day", () => {
    expect(sumDailyCounts([[1, 2, 3], [7]], 3)).toEqual([1, 2, 10]);
  });

  it("is days without solves for no series", () => {
    expect(sumDailyCounts([], 2)).toEqual([0, 0]);
  });
});
