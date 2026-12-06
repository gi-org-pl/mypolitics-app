import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { decodeComparisonLink } from "./decodeComparisonLink";

const decode = (query: string) =>
  decodeComparisonLink(new URLSearchParams(query));

describe("decodeComparisonLink()", () => {
  describe("given identifiers joined by a dot", () => {
    it("returns their people", () => {
      expect(decode(`compare=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}`)).toEqual([
        { resultId: FRIEND_IDS[0] },
        { resultId: FRIEND_IDS[1] },
      ]);
    });

    it("returns an identifier given twice once", () => {
      expect(decode(`compare=${FRIEND_IDS[0]}.${FRIEND_IDS[0]}`)).toEqual([
        { resultId: FRIEND_IDS[0] },
      ]);
    });
  });

  describe("given names", () => {
    it("gives each person the name in the same place, an empty one none", () => {
      expect(
        decode(
          `compare=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}.${FRIEND_IDS[2]}&name=&name=Ola`,
        ),
      ).toEqual([
        { resultId: FRIEND_IDS[0] },
        { resultId: FRIEND_IDS[1], name: "Ola" },
        { resultId: FRIEND_IDS[2] },
      ]);
    });

    it("reads any text a name was encoded from", () => {
      const params = new URLSearchParams({ compare: FRIEND_IDS[0] });

      params.append("name", "Ola & Kasia. #1 \u{1F49C} ?x=y");

      expect(decodeComparisonLink(params)).toEqual([
        { resultId: FRIEND_IDS[0], name: "Ola & Kasia. #1 \u{1F49C} ?x=y" },
      ]);
    });

    it("cuts a name to the length a name can have", () => {
      expect(
        decode(`compare=${FRIEND_IDS[0]}&name=${"a".repeat(60)}`)?.[0].name,
      ).toBe("a".repeat(40));
    });
  });

  describe("given the legacy parameter", () => {
    it("reads it as the identifiers", () => {
      expect(decode(`porownaj=${FRIEND_IDS[0]}.${FRIEND_IDS[1]}`)).toEqual([
        { resultId: FRIEND_IDS[0] },
        { resultId: FRIEND_IDS[1] },
      ]);
    });

    it("prefers the current parameter when both are there", () => {
      expect(
        decode(`porownaj=${FRIEND_IDS[1]}&compare=${FRIEND_IDS[0]}`),
      ).toEqual([{ resultId: FRIEND_IDS[0] }]);
    });
  });

  describe("given anything else", () => {
    it("returns nothing", () => {
      expect(decode("")).toBeUndefined();
      expect(decode("compare=")).toBeUndefined();
      expect(decode("name=Ola")).toBeUndefined();
      expect(decode(`compare=${FRIEND_IDS[0]}.`)).toBeUndefined();
      expect(
        decode(`compare=${FRIEND_IDS[0]},${FRIEND_IDS[1]}`),
      ).toBeUndefined();
      expect(decode(`compare=${FRIEND_IDS[0]}.Ola`)).toBeUndefined();
      expect(decode(`compare=${FRIEND_IDS.join(".")}`)).toBeUndefined();
    });
  });
});
