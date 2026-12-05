import { describe, expect, it } from "vitest";

import { filterOrientationGroups } from "./filterOrientationGroups";

const groups = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [{ id: "a", name: "Komitet Zielone Miasto" }],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      { id: "b", name: "Miasto pieszych" },
      { id: "c", name: "Śmiałe inwestycje" },
    ],
  },
];

describe("filterOrientationGroups()", () => {
  describe("given no search and no kind", () => {
    it("returns every group", () => {
      expect(filterOrientationGroups(groups, "", undefined)).toEqual(groups);
    });
  });

  describe("given a search", () => {
    it("keeps the matching orientations of every group, ignoring case", () => {
      expect(
        filterOrientationGroups(groups, "MIASTO", undefined).map(
          ({ orientations }) => orientations.map(({ id }) => id),
        ),
      ).toEqual([["a"], ["b"]]);
    });
  });

  describe("given a kind, or a search nothing matches", () => {
    it("keeps that kind only, and leaves empty groups out", () => {
      expect(
        filterOrientationGroups(groups, "", "pole").map(({ id }) => id),
      ).toEqual(["pole"]);
      expect(filterOrientationGroups(groups, "xyz", undefined)).toEqual([]);
    });
  });
});
