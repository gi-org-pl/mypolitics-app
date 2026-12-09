import { describe, expect, it } from "vitest";

import type { OrientationGroup } from "@/types/orientation";

import { findWholeKind } from "./findWholeKind";

const groups: OrientationGroup[] = [
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "a", name: "A" },
      { id: "b", name: "B" },
    ],
  },
  { id: "pole", label: "Bieguny", orientations: [{ id: "c", name: "C" }] },
];

describe("findWholeKind()", () => {
  describe("given every orientation of one kind, in any order", () => {
    it("returns that kind", () => {
      expect(findWholeKind(groups, ["a", "b"])).toBe("idea");
      expect(findWholeKind(groups, ["b", "a"])).toBe("idea");
      expect(findWholeKind(groups, ["c"])).toBe("pole");
    });
  });

  describe("given a part of a kind", () => {
    it("returns nothing", () => {
      expect(findWholeKind(groups, ["a"])).toBe(undefined);
    });
  });

  describe("given a kind and one orientation more", () => {
    it("returns nothing", () => {
      expect(findWholeKind(groups, ["a", "b", "c"])).toBe(undefined);
    });
  });

  describe("given as many ids as a kind but not its own", () => {
    it("returns nothing", () => {
      expect(findWholeKind(groups, ["a", "c"])).toBe(undefined);
    });
  });

  describe("given no ids", () => {
    it("returns nothing", () => {
      expect(findWholeKind(groups, [])).toBe(undefined);
    });
  });
});
