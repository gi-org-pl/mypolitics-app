import { describe, expect, it } from "vitest";

import { getTextLines } from "./getTextLines";

describe("getTextLines", () => {
  it("counts one line for a text that fits, and for none", () => {
    expect(getTextLines("Lewica", 16, 500)).toBe(1);
    expect(getTextLines("", 16, 500)).toBe(1);
  });

  it("counts more for a longer text, a larger one and a narrower place", () => {
    const text = "Umiarkowany zwolennik gospodarki regulowanej";
    const lines = getTextLines(text, 16, 200);

    expect(lines).toBeGreaterThan(1);
    expect(getTextLines(`${text} ${text}`, 16, 200)).toBeGreaterThan(lines);
    expect(getTextLines(text, 32, 200)).toBeGreaterThan(lines);
    expect(getTextLines(text, 16, 100)).toBeGreaterThan(lines);
  });
});
