import { describe, expect, it } from "vitest";

import type { OrientationType } from "@/types/orientation";
import type { ResolvedModule, ResultEntry } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getShortResultsMatches } from "./getShortResultsMatches";

const createRanking = (
  type: OrientationType,
  values: Record<string, number | undefined>,
): ResolvedModule => ({
  type: "horizontal_bar",
  id: `ranking-${type}`,
  position: 0,
  column: "start",
  visibleRows: 5,
  entries: Object.entries(values).map(([id, value]) => ({
    orientation: { ...createOrientation(id, id), type },
    value,
    isOfficial: false,
  })),
});

const getIds = (modules: ResolvedModule[], leader?: ResultEntry) =>
  getShortResultsMatches(modules, leader).map(
    ({ orientation }) => orientation.id,
  );

describe("getShortResultsMatches()", () => {
  describe("given one ranking", () => {
    it("gives the two highest, the first one first, with their values alone", () => {
      const matches = getShortResultsMatches([
        createRanking("ideology", { a: 20, b: 80, c: 60 }),
      ]);

      expect(matches.map(({ value }) => value)).toEqual([80, 60]);
      expect(Object.keys(matches[0])).toEqual(["orientation", "value"]);
    });

    it("counts no entry without a value", () => {
      expect(getIds([createRanking("party", { a: undefined, b: 10 })])).toEqual(
        ["b"],
      );
    });
  });

  describe("given several rankings", () => {
    it("prefers the one of parties or people", () => {
      expect(
        getIds([
          createRanking("ideology", { liberalism: 90 }),
          createRanking("party", { greens: 40 }),
        ]),
      ).toEqual(["greens"]);
    });

    it("takes the first when none is of parties or people", () => {
      expect(
        getIds([
          createRanking("value", { freedom: 30 }),
          createRanking("ideology", { liberalism: 90 }),
        ]),
      ).toEqual(["freedom"]);
    });
  });

  describe("given a ranking with no value at all", () => {
    const ranking = createRanking("party", {
      greens: undefined,
      union: undefined,
    });

    it("takes the ones linked to the leader", () => {
      const leader = {
        orientation: {
          ...createOrientation("green"),
          linkedOrientationIds: ["greens"],
        },
      };

      expect(getIds([ranking], leader)).toEqual(["greens"]);
    });

    it("takes none when nobody leads", () => {
      expect(getIds([ranking])).toEqual([]);
    });
  });

  describe("given no ranking of the whole quiz", () => {
    it("gives none of one by category, and none of an empty one", () => {
      expect(
        getIds([
          {
            type: "horizontal_bar",
            id: "by-category",
            position: 0,
            column: "start",
            visibleRows: 5,
            categories: [],
          },
          createRanking("party", {}),
        ]),
      ).toEqual([]);
    });
  });
});
