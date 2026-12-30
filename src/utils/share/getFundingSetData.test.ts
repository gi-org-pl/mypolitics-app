import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";

import { getFundingSetData } from "./getFundingSetData";

describe("getFundingSetData()", () => {
  describe("given the short set of a programme", () => {
    it.each(Object.entries(FUNDING_MARKS))(
      "returns the file of %s as a data address",
      (_, { shortSet }) => {
        expect(getFundingSetData(shortSet)).toMatch(
          /^data:image\/png;base64,iVBOR/,
        );
      },
    );

    it("returns another file for each", () => {
      const sets = Object.values(FUNDING_MARKS).map(({ shortSet }) =>
        getFundingSetData(shortSet),
      );

      expect(new Set(sets).size).toBe(sets.length);
    });
  });

  describe("given an address of no short set", () => {
    it("throws, so that the build stops", () => {
      expect(() => getFundingSetData("/other.png")).toThrow("/other.png");
    });
  });
});
