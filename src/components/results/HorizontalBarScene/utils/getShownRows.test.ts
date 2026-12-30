import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getShownRows } from "./getShownRows";

const RESULTS = [90, 80, 70, 60, 50, 40].map((value, index) => ({
  orientation: createOrientation(`o${index + 1}`, ""),
  name: `${index + 1}`,
  value,
  place: index + 1,
  isTied: false,
}));

const getNames = (pickedId: string) =>
  getShownRows(RESULTS, pickedId, 1).map(({ orientation }) => orientation.name);

describe("getShownRows()", () => {
  describe("given a picked result among the first four", () => {
    it("returns the first four", () => {
      expect(getNames("o2")).toEqual(["1", "2", "3", "4"]);
    });
  });

  describe("given a picked result that stands lower", () => {
    it("puts it under the first three", () => {
      expect(getNames("o6")).toEqual(["1", "2", "3", "6"]);
    });
  });

  describe("given a part of the points", () => {
    it("gives every bar the same part of its percent", () => {
      expect(
        getShownRows(RESULTS, "o1", 0.5).map(({ value }) => value),
      ).toEqual([45, 40, 35, 30]);
    });
  });
});
