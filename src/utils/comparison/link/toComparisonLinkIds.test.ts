import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { toComparisonLinkIds } from "./toComparisonLinkIds";

describe("toComparisonLinkIds()", () => {
  describe("given result identifiers", () => {
    it("returns them in lower case, in the order given", () => {
      expect(
        toComparisonLinkIds([FRIEND_IDS[1].toUpperCase(), ` ${FRIEND_IDS[0]}`]),
      ).toEqual([FRIEND_IDS[1], FRIEND_IDS[0]]);
    });
  });

  describe("given an identifier twice", () => {
    it("keeps it once", () => {
      expect(
        toComparisonLinkIds([FRIEND_IDS[0], FRIEND_IDS[1], FRIEND_IDS[0]]),
      ).toEqual([FRIEND_IDS[0], FRIEND_IDS[1]]);
    });
  });

  describe("given six identifiers", () => {
    it("returns them all", () => {
      expect(toComparisonLinkIds(FRIEND_IDS.slice(0, 6))).toHaveLength(6);
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(toComparisonLinkIds([])).toBeUndefined();
      expect(toComparisonLinkIds(FRIEND_IDS)).toBeUndefined();
      expect(toComparisonLinkIds([FRIEND_IDS[0], "Ola"])).toBeUndefined();
      expect(toComparisonLinkIds([FRIEND_IDS[0], ""])).toBeUndefined();
    });
  });
});
