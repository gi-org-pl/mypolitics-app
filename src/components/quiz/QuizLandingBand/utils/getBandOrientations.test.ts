import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getBandOrientations } from "./getBandOrientations";

const createRow = (count: number, imageUrl?: string) =>
  Array.from({ length: count }, (_, index) =>
    createOrientation(`orientation-${index}`, undefined, { imageUrl }),
  );

describe("getBandOrientations()", () => {
  describe("given orientations with pictures", () => {
    it("returns them all", () => {
      expect(getBandOrientations(createRow(4, "/icon.svg"))).toHaveLength(4);
    });
  });

  describe("given the two of a quiz that checks knowledge", () => {
    it("returns none", () => {
      expect(getBandOrientations(createRow(2, "/icon.svg"))).toEqual([]);
    });
  });

  describe("given orientations without pictures", () => {
    it("returns none", () => {
      expect(getBandOrientations(createRow(4))).toEqual([]);
    });
  });
});
