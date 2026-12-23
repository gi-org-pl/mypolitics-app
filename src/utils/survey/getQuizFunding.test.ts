import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";

import { getQuizFunding } from "./getQuizFunding";

describe("getQuizFunding()", () => {
  describe("given a funding tag among the others", () => {
    it("returns the marking of its programme", () => {
      expect(getQuizFunding(["history", "funding-fm"])).toEqual([
        FUNDING_MARKS.fm,
      ]);
      expect(getQuizFunding(["funding-proo"])).toEqual([FUNDING_MARKS.proo]);
    });
  });

  describe("given a quiz two programmes paid for", () => {
    it("returns both markings", () => {
      expect(getQuizFunding(["funding-proo", "funding-fm"])).toEqual([
        FUNDING_MARKS.fm,
        FUNDING_MARKS.proo,
      ]);
    });
  });

  describe("given no funding tag the app knows", () => {
    it("returns nothing", () => {
      expect(getQuizFunding()).toEqual([]);
      expect(getQuizFunding(["history", "constructor"])).toEqual([]);
    });
  });
});
