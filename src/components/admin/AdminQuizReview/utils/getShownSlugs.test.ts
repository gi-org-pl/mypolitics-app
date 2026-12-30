import { describe, expect, it } from "vitest";

import { getShownSlugs } from "./getShownSlugs";

const TAKEN_OVER = { slugs: ["woda"] };

describe("getShownSlugs()", () => {
  describe("given its own address", () => {
    it("shows that one", () => {
      expect(
        getShownSlugs(["deszczowka"], "READY_FOR_REVIEW", TAKEN_OVER),
      ).toEqual(["deszczowka"]);
    });
  });

  describe("given no address of its own", () => {
    it("shows the one it takes over", () => {
      expect(getShownSlugs([], "READY_FOR_REVIEW", TAKEN_OVER)).toEqual([
        "woda",
      ]);
    });

    it("shows none when it takes over none", () => {
      expect(getShownSlugs([], "READY_FOR_REVIEW")).toEqual([]);
    });

    it("shows none once it is rejected", () => {
      expect(getShownSlugs([], "REJECTED", TAKEN_OVER)).toEqual([]);
    });
  });
});
