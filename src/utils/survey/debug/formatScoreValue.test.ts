import { describe, expect, it } from "vitest";

import { formatScoreValue } from "./formatScoreValue";

describe("formatScoreValue()", () => {
  it("prints a value as a percentage with one decimal", () => {
    expect(formatScoreValue(62.456)).toBe("62.5%");
    expect(formatScoreValue(0)).toBe("0.0%");
  });

  it("prints a dash when there is no value", () => {
    expect(formatScoreValue()).toBe("-");
  });
});
