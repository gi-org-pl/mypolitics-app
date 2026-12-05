import { describe, expect, it } from "vitest";

import { groupOrientationsByKind } from "./groupOrientationsByKind";

const orientation = (id: string, kind: string, position: number) => ({
  id,
  kind,
  position,
});

describe("groupOrientationsByKind()", () => {
  describe("given orientations of some kinds", () => {
    it("groups them in the order of the kind table, by position, leaving empty kinds out", () => {
      const groups = groupOrientationsByKind([
        orientation("b", "pole", 1),
        orientation("a", "organisation", 0),
        orientation("c", "pole", 0),
      ]);

      expect(
        groups.map(({ kind, orientations }) => [
          kind,
          orientations.map(({ id }) => id),
        ]),
      ).toEqual([
        ["organisation", ["a"]],
        ["pole", ["c", "b"]],
      ]);
    });
  });

  describe("given an orientation of an unknown kind", () => {
    it("puts it with other", () => {
      expect(groupOrientationsByKind([orientation("x", "newer", 0)])).toEqual([
        { kind: "other", orientations: [orientation("x", "newer", 0)] },
      ]);
    });
  });

  describe("given no orientation", () => {
    it("returns no group", () => {
      expect(groupOrientationsByKind([])).toEqual([]);
    });
  });
});
