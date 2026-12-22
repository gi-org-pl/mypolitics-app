import { describe, expect, it } from "vitest";

import { bindNumberRanges } from "./bindNumberRanges";

describe("bindNumberRanges()", () => {
  describe("given a range of years", () => {
    it("joins its two sides around the dash", () => {
      expect(bindNumberRanges("na lata 2018–2030 PROO")).toBe(
        "na lata 2018⁠–⁠2030 PROO",
      );
    });
  });

  describe("given a dash between words", () => {
    it("leaves it as it is", () => {
      expect(bindNumberRanges("Wolności – Centrum")).toBe("Wolności – Centrum");
    });
  });
});
