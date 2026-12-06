import { describe, expect, it } from "vitest";

import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { decodeComparisonLink } from "./decodeComparisonLink";
import { encodeComparisonLink } from "./encodeComparisonLink";

describe("encodeComparisonLink()", () => {
  describe("given the identifiers of the people compared", () => {
    it("joins them by a dot", () => {
      expect(encodeComparisonLink(FRIEND_IDS.slice(0, 2))).toBe(
        `${FRIEND_IDS[0]}.${FRIEND_IDS[1]}`,
      );
    });

    it("carries nothing but the identifiers", () => {
      const value = encodeComparisonLink(FRIEND_IDS.slice(0, 3)) ?? "";

      expect(value).toMatch(/^[\da-f.-]+$/);
    });

    it("decodes back to the same identifiers", () => {
      const ids = FRIEND_IDS.slice(0, 6);

      expect(
        decodeComparisonLink(
          new URLSearchParams({ compare: encodeComparisonLink(ids) ?? "" }),
        )?.map(({ resultId }) => resultId),
      ).toEqual(ids);
    });
  });

  describe("given identifiers that cannot make a link", () => {
    it("returns nothing", () => {
      expect(encodeComparisonLink([])).toBeUndefined();
      expect(encodeComparisonLink(FRIEND_IDS)).toBeUndefined();
      expect(encodeComparisonLink(["Ola"])).toBeUndefined();
    });
  });
});
