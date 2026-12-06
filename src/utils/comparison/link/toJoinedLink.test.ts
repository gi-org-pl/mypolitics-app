import { describe, expect, it } from "vitest";

import {
  FRIEND_IDS,
  TAKER_ID,
} from "@/utils/comparison/people/people.fixtures";

import { toJoinedLink } from "./toJoinedLink";

describe("toJoinedLink()", () => {
  describe("given an own result and the people of a comparison", () => {
    it("puts the own result first", () => {
      expect(toJoinedLink(TAKER_ID, FRIEND_IDS.slice(0, 2))).toBe(
        [TAKER_ID, FRIEND_IDS[0], FRIEND_IDS[1]].join("."),
      );
    });

    it("keeps the own result once when it is in the comparison already", () => {
      expect(toJoinedLink(FRIEND_IDS[1], FRIEND_IDS.slice(0, 3))).toBe(
        [FRIEND_IDS[1], FRIEND_IDS[0], FRIEND_IDS[2]].join("."),
      );
    });

    it("leaves out the people beyond what a comparison holds", () => {
      expect(toJoinedLink(TAKER_ID, FRIEND_IDS.slice(0, 6))).toBe(
        [TAKER_ID, ...FRIEND_IDS.slice(0, 5)].join("."),
      );
    });
  });

  describe("given an own result that is not a result identifier", () => {
    it("returns nothing", () => {
      expect(toJoinedLink("Ola", FRIEND_IDS.slice(0, 1))).toBeUndefined();
    });
  });
});
