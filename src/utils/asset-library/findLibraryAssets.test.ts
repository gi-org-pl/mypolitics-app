import { describe, expect, it } from "vitest";

import { findLibraryAssets } from "./findLibraryAssets";
import { PARTY_ASSETS } from "./libraryAssets.fixtures";

const idsOf = (search: string) =>
  findLibraryAssets(PARTY_ASSETS, search, "pl").map(({ id }) => id);

describe("findLibraryAssets()", () => {
  describe("given no search", () => {
    it("gives every asset by name", () => {
      expect(idsOf(" ")).toEqual([
        "party-ko",
        "party-nowa-lewica",
        "party-razem",
        "party-polska-2050",
        "party-pis",
      ]);
    });
  });

  describe("given part of a name", () => {
    it("finds it, letter case and diacritics ignored", () => {
      expect(idsOf("sprawiedliwosc")).toEqual(["party-pis"]);
      expect(idsOf("LEWICA")).toEqual(["party-nowa-lewica"]);
    });
  });

  describe("given the short name of an id", () => {
    it("finds the asset of that id first", () => {
      expect(idsOf("PiS")).toEqual(["party-pis"]);
      expect(idsOf("ko")).toEqual(["party-ko"]);
    });

    it("then the others that contain it", () => {
      expect(idsOf("o")[0]).toBe("party-ko");
    });
  });

  describe("given text no asset has", () => {
    it("finds nothing", () => {
      expect(idsOf("zieloni")).toEqual([]);
    });
  });
});
