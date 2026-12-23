import { describe, expect, it } from "vitest";

import { toVersionModules } from "./toVersionModules";

const listed = {
  "list-anna": { type: "party", name: "Anna" },
  "list-jan": { type: "party", name: "Jan" },
  "list-leader": { type: "identity", name: "Leader" },
} as const;

const modules = [
  { id: "header", orientationIds: ["list-anna", "list-jan"] },
  { id: "identity", orientationIds: ["list-leader"] },
  { id: "map" },
];

describe("toVersionModules()", () => {
  describe("given a version with none of the identifiers of the list", () => {
    it("replaces each by that of the orientation with the same type and name, and nothing else", () => {
      expect(
        toVersionModules(modules, listed, [
          { id: "other-leader", type: "identity", name: "Leader" },
          { id: "other-jan", type: "party", name: "Jan" },
          { id: "other-anna", type: "party", name: "Anna" },
        ]),
      ).toEqual([
        { id: "header", orientationIds: ["other-anna", "other-jan"] },
        { id: "identity", orientationIds: ["other-leader"] },
        { id: "map" },
      ]);
    });

    it("leaves an identifier with no orientation of the same type and name", () => {
      expect(
        toVersionModules(modules, listed, [
          { id: "other-anna", type: "identity", name: "Anna" },
          { id: "other-jan", type: "party", name: "Janina" },
          { id: "nameless", type: "party", name: undefined },
        ]),
      ).toEqual(modules);
    });

    it("leaves an identifier the types and names do not have", () => {
      expect(
        toVersionModules([{ orientationIds: ["unknown"] }], listed, [
          { id: "nameless", type: "party", name: undefined },
        ]),
      ).toEqual([{ orientationIds: ["unknown"] }]);
    });
  });

  describe("given a version with an identifier of the list", () => {
    it("returns the list as it is", () => {
      expect(
        toVersionModules(modules, listed, [
          { id: "list-jan", type: "party", name: "Jan" },
          { id: "other-anna", type: "party", name: "Anna" },
        ]),
      ).toBe(modules);
    });
  });
});
