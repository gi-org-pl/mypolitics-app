import { describe, expect, it } from "vitest";

import { COMPARISON_TINTS } from "@/constants/comparison";

import { getPersonTint } from "./getPersonTint";

describe("getPersonTint()", () => {
  describe("given the slot of a person", () => {
    it("returns the tint of that slot, emerald first", () => {
      expect(getPersonTint({ slot: 0 })).toBe("oklch(76.5% 0.177 163.223)");
      expect(getPersonTint({ slot: 1 })).toBe(COMPARISON_TINTS[1]);
      expect(getPersonTint({ slot: 5 })).toBe(COMPARISON_TINTS[5]);
    });
  });
});
