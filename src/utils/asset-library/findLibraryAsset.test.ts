import { describe, expect, it } from "vitest";

import type { LibraryAsset } from "@/types/asset-library";

import { findLibraryAsset } from "./findLibraryAsset";

const toAsset = (id: string, hash: string): LibraryAsset => ({
  id,
  kind: "party",
  url: `https://assets.mypolitics.pl/assets/library/${id}.${hash}.svg`,
  name: id,
  width: 512,
  height: 512,
  licence: "official",
  source: "https://example.com/",
  refs: {},
});

const ASSETS = [
  toAsset("party-ko", "11111111"),
  toAsset("party-pis", "22222222"),
];

describe("findLibraryAsset()", () => {
  describe("given the address of a file of an asset", () => {
    it("finds the asset", () => {
      expect(findLibraryAsset(ASSETS, ASSETS[1].url)).toBe(ASSETS[1]);
    });

    it("finds it by an older file too", () => {
      expect(
        findLibraryAsset(
          ASSETS,
          "https://assets.mypolitics.pl/assets/library/party-ko.99999999.webp",
        ),
      ).toBe(ASSETS[0]);
    });
  });

  describe("given an asset the list does not have, or no file of the library", () => {
    it.each([
      "https://assets.mypolitics.pl/assets/library/party-razem.33333333.svg",
      "https://files.mypolitics.pl/icons/ko.png",
      undefined,
    ])("finds nothing for %s", (address) => {
      expect(findLibraryAsset(ASSETS, address)).toBeUndefined();
    });
  });
});
