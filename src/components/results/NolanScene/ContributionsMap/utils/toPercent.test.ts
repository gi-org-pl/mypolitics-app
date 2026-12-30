import { describe, expect, it } from "vitest";

import { toPercent } from "./toPercent";

describe("toPercent()", () => {
  it("writes the value as a percentage", () => {
    expect(toPercent(42.5)).toBe("42.5%");
  });

  it("keeps a value outside the drawing as it is", () => {
    expect(toPercent(-3)).toBe("-3%");
  });
});
