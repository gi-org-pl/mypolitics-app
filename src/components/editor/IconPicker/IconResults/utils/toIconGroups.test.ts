import { describe, expect, it } from "vitest";

import { toIconGroups } from "./toIconGroups";

describe("toIconGroups()", () => {
  describe("given icons of several groups", () => {
    it("gives one entry per run of one group, with its name, in order", () => {
      const groups = toIconGroups(["fa-landmark", "fa-coins", "fa-industry"]);

      expect(groups.map(({ group, icons }) => [group, icons])).toEqual([
        ["politics", ["fa-landmark"]],
        ["economy", ["fa-coins", "fa-industry"]],
      ]);
      expect(groups[1].label.message ?? groups[1].label.id).toBeTruthy();
    });
  });

  describe("given an id that is not in the set", () => {
    it("leaves it out", () => {
      expect(toIconGroups(["nothing"])).toEqual([]);
    });
  });
});
