import { describe, expect, it } from "vitest";

import { toLibraryAssetId } from "./toLibraryAssetId";

describe("toLibraryAssetId()", () => {
  describe("given the address of a file of the library", () => {
    it.each([
      [
        "https://assets.mypolitics.pl/assets/library/party-pis.1ec6a461.svg",
        "party-pis",
      ],
      [
        "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.0a1b2c3d.webp?v=2#tile",
        "party-nowa-lewica",
      ],
      [
        " https://assets.mypolitics.pl/assets/library/person-jan-kowalski-1975.89abcdef.webp ",
        "person-jan-kowalski-1975",
      ],
    ])("reads the id from %s", (address, id) => {
      expect(toLibraryAssetId(address)).toBe(id);
    });
  });

  describe("given any other address", () => {
    it.each([
      [
        "another host",
        "https://files.mypolitics.pl/assets/library/party-pis.1ec6a461.svg",
      ],
      [
        "plain http",
        "http://assets.mypolitics.pl/assets/library/party-pis.1ec6a461.svg",
      ],
      [
        "a manifest",
        "https://assets.mypolitics.pl/assets/library/manifest/party.json",
      ],
      [
        "another folder",
        "https://assets.mypolitics.pl/quizzes/party-pis.1ec6a461.svg",
      ],
      [
        "a file with no hash",
        "https://assets.mypolitics.pl/assets/library/party-pis.svg",
      ],
      [
        "a one-word id",
        "https://assets.mypolitics.pl/assets/library/party.1ec6a461.svg",
      ],
      ["an icon id", "fa-feather"],
      ["no address", undefined],
      ["null", null],
    ])("gives nothing for %s", (_name, address) => {
      expect(toLibraryAssetId(address)).toBeUndefined();
    });
  });
});
