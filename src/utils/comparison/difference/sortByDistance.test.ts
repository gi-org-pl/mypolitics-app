import { describe, expect, it } from "vitest";

import { sortByDistance } from "./sortByDistance";

describe("sortByDistance()", () => {
  describe("given items with distances", () => {
    it("puts the largest distance first and keeps the order of equal ones", () => {
      const items = [
        { id: "a", distance: 1 },
        { id: "b", distance: 3 },
        { id: "c", distance: 0 },
        { id: "d", distance: 3 },
      ];

      expect(sortByDistance(items).map(({ id }) => id)).toEqual([
        "b",
        "d",
        "a",
        "c",
      ]);
    });
  });

  describe("given items with no distance", () => {
    it("puts them last, in the order given", () => {
      const items: { id: string; distance?: number }[] = [
        { id: "a" },
        { id: "b", distance: 2 },
        { id: "c" },
        { id: "d", distance: 0 },
      ];

      expect(sortByDistance(items).map(({ id }) => id)).toEqual([
        "b",
        "d",
        "a",
        "c",
      ]);
    });
  });

  describe("given a list", () => {
    it("leaves it as it is", () => {
      const items = [{ distance: 0 }, { distance: 2 }];

      sortByDistance(items);

      expect(items).toEqual([{ distance: 0 }, { distance: 2 }]);
    });
  });
});
