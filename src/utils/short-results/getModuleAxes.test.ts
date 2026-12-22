import { describe, expect, it } from "vitest";

import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";

import { getModuleAxes } from "./getModuleAxes";

describe("getModuleAxes()", () => {
  describe("given axes in groups", () => {
    const module = findModule("multi_axis");

    it("gives the first axis of each group under the name of the group", () => {
      expect(getModuleAxes(module).map(({ id, name }) => [id, name])).toEqual(
        module.groups.map(({ name, axes: [headline] }) => [headline.id, name]),
      );
    });

    it("gives nothing for a group with no axis", () => {
      expect(
        getModuleAxes({ ...module, groups: [{ name: "Ustrój", axes: [] }] }),
      ).toEqual([]);
    });
  });

  describe("given one axis", () => {
    it("gives it with the marker of its module and no name", () => {
      const module = findModule("double_axis");
      const [axis] = getModuleAxes({ ...module, marker: 40 });

      expect(axis).toMatchObject({ id: module.axis.id, marker: 40 });
      expect(axis.name).toBeUndefined();
    });
  });

  describe("given a value of one orientation", () => {
    it("gives a bar with no end, led by that orientation", () => {
      const module = findModule("single_axis");

      expect(getModuleAxes(module)).toEqual([
        {
          id: module.entry.orientation.id,
          start: module.entry,
          lead: module.entry.orientation,
          marker: module.marker,
        },
      ]);
    });
  });

  describe("given a module that has no axes", () => {
    it("gives none", () => {
      expect(getModuleAxes(findModule("traits"))).toEqual([]);
    });
  });
});
