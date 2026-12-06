import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { toComparisonLinkPeople } from "./toComparisonLinkPeople";

describe("toComparisonLinkPeople()", () => {
  describe("given people with result identifiers", () => {
    it("returns them in the order given, the identifiers in lower case", () => {
      expect(
        toComparisonLinkPeople([
          { resultId: ` ${FRIEND_IDS[1].toUpperCase()}` },
          { resultId: FRIEND_IDS[0], name: "Ola" },
        ]),
      ).toEqual([
        { resultId: FRIEND_IDS[1] },
        { resultId: FRIEND_IDS[0], name: "Ola" },
      ]);
    });

    it("keeps a person given twice once, with the first name", () => {
      expect(
        toComparisonLinkPeople([
          { resultId: FRIEND_IDS[0], name: "Ola" },
          { resultId: FRIEND_IDS[0], name: "Kasia" },
        ]),
      ).toEqual([{ resultId: FRIEND_IDS[0], name: "Ola" }]);
    });
  });

  describe("given names to tidy", () => {
    it("trims them, cuts them to 40 characters and drops empty ones", () => {
      expect(
        toComparisonLinkPeople([
          { resultId: FRIEND_IDS[0], name: "  Ola  " },
          { resultId: FRIEND_IDS[1], name: "   " },
          { resultId: FRIEND_IDS[2], name: `${"b".repeat(39)} c` },
        ]),
      ).toEqual([
        { resultId: FRIEND_IDS[0], name: "Ola" },
        { resultId: FRIEND_IDS[1] },
        { resultId: FRIEND_IDS[2], name: "b".repeat(39) },
      ]);
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(toComparisonLinkPeople([])).toBeUndefined();
      expect(
        toComparisonLinkPeople([
          { resultId: FRIEND_IDS[0] },
          { resultId: "Ola" },
        ]),
      ).toBeUndefined();
    });
  });
});
