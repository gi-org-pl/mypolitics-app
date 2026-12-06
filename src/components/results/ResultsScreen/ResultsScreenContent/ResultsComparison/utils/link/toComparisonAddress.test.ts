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
        toComparisonAddress(ORIGIN, [
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID },
          { resultId: SECOND_FRIEND_ID },
        ]),
      ).toBe(
        `${ORIGIN}/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      );
    });

    it("carries the names they go by", () => {
      expect(
        toComparisonAddress(ORIGIN, [
          { resultId: TAKER_ID },
          { resultId: FRIEND_ID, name: "Ola" },
        ]),
      ).toBe(
        `${ORIGIN}/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}&name=&name=Ola`,
      );
    });
  });

  describe("given nobody to compare with", () => {
    it("returns nothing", () => {
      expect(toComparisonAddress(ORIGIN, [])).toBeUndefined();
      expect(
        toComparisonAddress(ORIGIN, [{ resultId: TAKER_ID }]),
      ).toBeUndefined();
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(
        toComparisonAddress(ORIGIN, [
          { resultId: TAKER_ID },
          { resultId: "Ola" },
        ]),
      ).toBeUndefined();
    });
  });
});
