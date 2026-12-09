import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { decodeComparisonLink } from "./decodeComparisonLink";
import { toComparisonParams } from "./toComparisonParams";

describe("toComparisonParams()", () => {
  describe("given people without names", () => {
    it("carries their identifiers only", () => {
      expect(
        toComparisonParams([
          { resultId: FRIEND_IDS[0] },
          { resultId: FRIEND_IDS[1] },
        ])?.toString(),
      ).toBe(`compare=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}`);
    });
  });

  describe("given people with names", () => {
    it("carries a name per person up to the last one named", () => {
      expect(
        toComparisonParams([
          { resultId: FRIEND_IDS[0] },
          { resultId: FRIEND_IDS[1], name: "Ola" },
          { resultId: FRIEND_IDS[2] },
        ])?.toString(),
      ).toBe(
        `compare=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}.${FRIEND_IDS[2]}&name=&name=Ola`,
      );
    });

    it("encodes any text so that it reads back the same", () => {
      const people = [
        { resultId: FRIEND_IDS[0], name: "Ola & Kasia. #1 \u{1F49C} ?x=y/z" },
        { resultId: FRIEND_IDS[1], name: "Zażółć gęślą jaźń" },
      ];
      const query = toComparisonParams(people)?.toString() ?? "";

      expect(query).not.toMatch(/[#?/ ]|&x=/u);
      expect(decodeComparisonLink(new URLSearchParams(query))).toEqual(people);
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(toComparisonParams([])).toBeUndefined();
      expect(toComparisonParams([{ resultId: "Ola" }])).toBeUndefined();
    });
  });
});
