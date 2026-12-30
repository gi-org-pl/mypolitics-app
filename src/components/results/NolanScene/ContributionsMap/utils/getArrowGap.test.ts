import { describe, expect, it } from "vitest";

import { DOT_GAP, JUNCTION_GAP } from "../ContributionsMap.constants";
import { getArrowGap } from "./getArrowGap";

const DOT = { x: 50, y: 50 };

describe("getArrowGap()", () => {
  it("stops an arrow that ends at the dot before the dot", () => {
    expect(getArrowGap({ x: 51, y: 51 }, DOT, true)).toBe(DOT_GAP);
    expect(getArrowGap({ x: 51, y: 51 }, DOT, false)).toBe(DOT_GAP);
  });

  it("stops an arrow another one follows a little before its end", () => {
    expect(getArrowGap({ x: 20, y: 20 }, DOT, false)).toBe(JUNCTION_GAP);
  });

  it("does not shorten the last arrow away from the dot", () => {
    expect(getArrowGap({ x: 20, y: 20 }, DOT, true)).toBe(0);
  });
});
