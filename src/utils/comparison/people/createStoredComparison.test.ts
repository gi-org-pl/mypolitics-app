import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";

import { createStoredComparison } from "./createStoredComparison";

describe("createStoredComparison()", () => {
  describe("given the kind of the other side", () => {
    it("returns a comparison of that kind with nobody in it", () => {
      expect(createStoredComparison(ComparisonMode.Friend)).toEqual({
        mode: ComparisonMode.Friend,
        people: [],
        isLettered: false,
      });
    });
  });
});
