import { describe, expect, it } from "vitest";

import {
  FRIEND_IDS,
  TAKER_ID,
} from "@/utils/comparison/people/people.fixtures";

import { toJoinedLink } from "./toJoinedLink";

const toPeople = (ids: string[]) => ids.map((resultId) => ({ resultId }));
const joined = (ownId: string, ids: string[]) =>
  toJoinedLink(ownId, toPeople(ids))?.get("compare");

describe("toJoinedLink()", () => {
  describe("given an own result and the people of a comparison", () => {
    it("puts the own result first", () => {
      expect(joined(TAKER_ID, FRIEND_IDS.slice(0, 2))).toBe(
        [TAKER_ID, FRIEND_IDS[0], FRIEND_IDS[1]].join("."),
      );
    });

    it("keeps the own result once when it is in the comparison already", () => {
      expect(joined(FRIEND_IDS[1], FRIEND_IDS.slice(0, 3))).toBe(
        [FRIEND_IDS[1], FRIEND_IDS[0], FRIEND_IDS[2]].join("."),
      );
    });

    it("leaves out the people beyond what a comparison holds", () => {
      expect(joined(TAKER_ID, FRIEND_IDS.slice(0, 6))).toBe(
        [TAKER_ID, ...FRIEND_IDS.slice(0, 5)].join("."),
      );
    });
  });

  describe("given people with names", () => {
    it("carries their names, and none for the own result", () => {
      expect(
        toJoinedLink(TAKER_ID, [
          { resultId: FRIEND_IDS[0], name: "Ola" },
          { resultId: TAKER_ID, name: "Adam" },
        ])?.getAll("name"),
      ).toEqual(["", "Ola"]);
    });
  });

  describe("given an own result that is not a result identifier", () => {
    it("returns nothing", () => {
      expect(
        toJoinedLink("Ola", toPeople(FRIEND_IDS.slice(0, 1))),
      ).toBeUndefined();
    });
  });
});
