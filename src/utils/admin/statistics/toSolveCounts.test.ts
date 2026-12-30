import { describe, expect, it } from "vitest";

import { toSolveCounts } from "./toSolveCounts";

describe("toSolveCounts()", () => {
  it("counts the last 30 days, 7 days and the last one", () => {
    const counts = [
      ...Array<number>(60).fill(100),
      ...Array<number>(30).fill(1),
    ];

    expect(toSolveCounts(counts, 9000)).toEqual({
      total: 9000,
      month: 30,
      week: 7,
      day: 1,
    });
  });
});
