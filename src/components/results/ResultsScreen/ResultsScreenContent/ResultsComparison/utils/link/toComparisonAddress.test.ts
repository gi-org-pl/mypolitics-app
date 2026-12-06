import { describe, expect, it } from "vitest";

import {
  FRIEND_ID,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toComparisonAddress } from "./toComparisonAddress";

const ORIGIN = "https://mypolitics.pl";

describe("toComparisonAddress()", () => {
  describe("given the people of a comparison", () => {
    it("addresses the result of the first, with everyone in the link", () => {
      expect(
        toComparisonAddress(ORIGIN, [TAKER_ID, FRIEND_ID, SECOND_FRIEND_ID]),
      ).toBe(
        `${ORIGIN}/results/${TAKER_ID}?porownaj=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      );
    });
  });

  describe("given nobody to compare with", () => {
    it("returns nothing", () => {
      expect(toComparisonAddress(ORIGIN, [])).toBeUndefined();
      expect(toComparisonAddress(ORIGIN, [TAKER_ID])).toBeUndefined();
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(toComparisonAddress(ORIGIN, [TAKER_ID, "Ola"])).toBeUndefined();
    });
  });
});
