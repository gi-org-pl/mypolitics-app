import { describe, expect, it } from "vitest";

import { omitOrientations } from "./omitOrientations";

const GROUPS = [
  { id: "pole", label: "Bieguny", orientations: [{ id: "a" }, { id: "b" }] },
  { id: "identity", label: "Tożsamości", orientations: [{ id: "c" }] },
];

describe("omitOrientations()", () => {
  describe("given orientations to leave out", () => {
    it("takes them out and drops a group left empty", () => {
      expect(omitOrientations(GROUPS, ["b", "c"])).toEqual([
        { id: "pole", label: "Bieguny", orientations: [{ id: "a" }] },
      ]);
    });
  });

  describe("given nothing to leave out", () => {
    it("keeps every group", () => {
      expect(omitOrientations(GROUPS, [])).toEqual(GROUPS);
    });
  });
});
