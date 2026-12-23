import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getListedTotal } from "./getListedTotal";

const toMembers = (pulls: (number | undefined)[]) =>
  pulls.map((pull, index) => ({
    orientation: createOrientation(`o${index}`),
    pull,
  }));

describe("getListedTotal()", () => {
  describe("given orientations that make up the side", () => {
    it("returns the very value of the side", () => {
      expect(0.1 + 0.2).not.toBe(0.3);
      expect(getListedTotal(toMembers([0.1, 0.2]), 0.3)).toBe(0.3);
    });
  });

  describe("given a side with an orientation that is not listed", () => {
    it("returns what the listed ones brought", () => {
      expect(getListedTotal(toMembers([12, 8]), 30)).toBe(20);
    });
  });

  describe("given a side without a value", () => {
    it("returns nothing brought", () => {
      expect(getListedTotal(toMembers([undefined, undefined]))).toBe(0);
    });
  });
});
