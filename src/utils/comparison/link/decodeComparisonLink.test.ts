import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { decodeComparisonLink } from "./decodeComparisonLink";

describe("decodeComparisonLink()", () => {
  describe("given identifiers joined by a dot", () => {
    it("returns them", () => {
      expect(decodeComparisonLink(`${FRIEND_IDS[0]}.${FRIEND_IDS[1]}`)).toEqual(
        [FRIEND_IDS[0], FRIEND_IDS[1]],
      );
    });

    it("returns an identifier given twice once", () => {
      expect(decodeComparisonLink(`${FRIEND_IDS[0]}.${FRIEND_IDS[0]}`)).toEqual(
        [FRIEND_IDS[0]],
      );
    });
  });

  describe("given anything else", () => {
    it("returns nothing", () => {
      expect(decodeComparisonLink(undefined)).toBeUndefined();
      expect(decodeComparisonLink(null)).toBeUndefined();
      expect(decodeComparisonLink("")).toBeUndefined();
      expect(decodeComparisonLink(`${FRIEND_IDS[0]}.`)).toBeUndefined();
      expect(
        decodeComparisonLink(`${FRIEND_IDS[0]},${FRIEND_IDS[1]}`),
      ).toBeUndefined();
      expect(decodeComparisonLink(`${FRIEND_IDS[0]}.Ola`)).toBeUndefined();
      expect(decodeComparisonLink(FRIEND_IDS.join("."))).toBeUndefined();
    });
  });
});
