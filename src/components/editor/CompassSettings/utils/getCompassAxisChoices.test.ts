import { describe, expect, it } from "vitest";

import { getCompassAxisChoices } from "./getCompassAxisChoices";

const AXES = [
  { id: "a", name: "A", kind: "compass_x" },
  { id: "b", name: "B", kind: "compass_x" },
  { id: "c", name: "C", kind: "compass_y" },
  { id: "d", name: "D", kind: "regular" },
];

describe("getCompassAxisChoices", () => {
  describe("given axes of several kinds", () => {
    it("offers only those of the kind, in their order", () => {
      expect(
        getCompassAxisChoices(AXES, "compass_x").map(({ id }) => id),
      ).toEqual(["a", "b"]);
    });
  });

  describe("given the axis the other side shows", () => {
    it("leaves it out", () => {
      expect(
        getCompassAxisChoices(AXES, "compass_x", "a").map(({ id }) => id),
      ).toEqual(["b"]);
    });
  });

  describe("given no axis of the kind", () => {
    it("offers none", () => {
      expect(getCompassAxisChoices(AXES, "other")).toEqual([]);
    });
  });
});
