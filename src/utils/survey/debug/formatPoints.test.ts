import { describe, expect, it } from "vitest";

import { formatPoints } from "./formatPoints";

describe("formatPoints()", () => {
  it("prints whole points as they are", () => {
    expect(formatPoints(3, 4)).toBe("3/4");
  });

  it("prints at most two decimals", () => {
    expect(formatPoints(2.5, 3.333_333)).toBe("2.5/3.33");
  });
});
