import { describe, expect, it } from "vitest";

import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { getShortResultsAxisNames } from "./getShortResultsAxisNames";

const { start, end } = createAxisPair("axis", "Lewica", "Prawica", 60, 40);

describe("getShortResultsAxisNames()", () => {
  describe("given an axis with a name and a lead", () => {
    it("gives both, each on one line", () => {
      expect(
        getShortResultsAxisNames({
          name: "Polityka\nzagraniczna",
          start,
          end,
          lead: start.orientation,
        }),
      ).toEqual({
        name: "Polityka zagraniczna",
        leadName: "Lewica",
        isTied: false,
      });
    });
  });

  describe("given no name of the axis", () => {
    it("lets the lead stand alone", () => {
      expect(
        getShortResultsAxisNames({ start, end, lead: end.orientation }),
      ).toEqual({ name: "", leadName: "Prawica", isTied: false });
    });

    it("names the axis by its sides when nobody leads", () => {
      expect(getShortResultsAxisNames({ start, end, lead: null })).toEqual({
        name: "Lewica / Prawica",
        leadName: "",
        isTied: true,
      });
    });

    it("names it by its only side when the lead has no name", () => {
      expect(
        getShortResultsAxisNames({
          start,
          lead: { id: "nameless", type: "ideology" },
        }),
      ).toEqual({ name: "Lewica", leadName: "", isTied: false });
    });
  });
});
