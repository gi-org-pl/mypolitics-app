import { describe, expect, it } from "vitest";

import type { ShortResults } from "@/types/short-results";

import { isShortResultsEmpty } from "./isShortResultsEmpty";
import { fullShortResults } from "./shortResults.fixtures";

const EMPTY: ShortResults = { axes: [], matches: [], traits: [] };

describe("isShortResultsEmpty()", () => {
  it("is true when no slot is filled", () => {
    expect(isShortResultsEmpty(EMPTY)).toBe(true);
  });

  it.each(["identity", "position", "axes", "matches", "traits"] as const)(
    "is false when only %s is filled",
    (slot) => {
      expect(
        isShortResultsEmpty({ ...EMPTY, [slot]: fullShortResults[slot] }),
      ).toBe(false);
    },
  );
});
