import { describe, expect, it } from "vitest";

import { BADGE_OFFSET } from "../ContributionsMap.constants";
import { getBadgePosition } from "./getBadgePosition";

describe("getBadgePosition()", () => {
  it("puts the number beside the middle of a horizontal arrow", () => {
    expect(getBadgePosition({ x: 10, y: 50 }, { x: 30, y: 50 })).toEqual({
      x: 20,
      y: 50 + BADGE_OFFSET,
    });
  });

  it("puts the number beside the middle of a vertical arrow", () => {
    expect(getBadgePosition({ x: 50, y: 10 }, { x: 50, y: 30 })).toEqual({
      x: 50 - BADGE_OFFSET,
      y: 20,
    });
  });

  it("puts the number of an arrow with no length on its point", () => {
    expect(getBadgePosition({ x: 40, y: 40 }, { x: 40, y: 40 })).toEqual({
      x: 40,
      y: 40,
    });
  });
});
