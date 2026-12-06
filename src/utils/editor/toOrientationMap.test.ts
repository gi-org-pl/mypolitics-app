import { describe, expect, it } from "vitest";

import type { OrientationGroup } from "@/types/orientation";

import { toOrientationMap } from "./toOrientationMap";

const group = (label: string, ids: string[]) =>
  ({
    id: label,
    label,
    orientations: ids.map((id) => ({ id, name: `Name ${id}` })),
  }) satisfies OrientationGroup;

describe("toOrientationMap()", () => {
  describe("given groups of orientations", () => {
    it("maps every orientation of every group by its id", () => {
      const map = toOrientationMap([
        group("A", ["a1", "a2"]),
        group("B", ["b1"]),
      ]);

      expect([...map.keys()]).toEqual(["a1", "a2", "b1"]);
      expect(map.get("b1")?.name).toBe("Name b1");
    });
  });

  describe("given no groups", () => {
    it("returns an empty map", () => {
      expect(toOrientationMap([]).size).toBe(0);
    });
  });
});
