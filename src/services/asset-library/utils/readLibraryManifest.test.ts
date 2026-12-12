import { describe, expect, it } from "vitest";

import { PARTY_MANIFEST } from "./libraryManifest.fixtures";
import { readLibraryManifest } from "./readLibraryManifest";

describe("readLibraryManifest()", () => {
  describe("given a manifest of the kind", () => {
    it("gives each asset with the full address of its file", () => {
      expect(readLibraryManifest(PARTY_MANIFEST, "party")).toEqual([
        {
          id: "party-ko",
          kind: "party",
          url: "https://assets.mypolitics.pl/assets/library/party-ko.1a2b3c4d.svg",
          name: "Koalicja Obywatelska",
          width: 588,
          height: 588,
          background: "#004494",
          author: "Koalicja Obywatelska",
          licence: "official",
          source: "https://commons.wikimedia.org/wiki/File:KO.svg",
          refs: { wikidata: "Q20004779" },
        },
        {
          id: "party-razem",
          kind: "party",
          url: "https://assets.mypolitics.pl/assets/library/party-razem.5e6f7a8b.webp",
          name: "Partia Razem",
          width: 512,
          height: 512,
          licence: "official",
          source: "https://partiarazem.pl/",
          refs: {},
        },
      ]);
    });
  });

  describe("given an asset it cannot read, or one of another kind", () => {
    it("leaves it out and keeps the rest", () => {
      const [ko, razem] = PARTY_MANIFEST.assets;

      expect(
        readLibraryManifest(
          {
            kind: "party",
            assets: [
              { ...ko, file: "elsewhere/party-ko.svg" },
              { ...ko, id: "person-jan-kowalski" },
              { ...ko, name: "" },
              razem,
            ],
          },
          "party",
        )?.map(({ id }) => id),
      ).toEqual(["party-razem"]);
    });
  });

  describe("given a manifest of another kind, or no manifest", () => {
    it.each([
      ["another kind", { ...PARTY_MANIFEST, kind: "flag" }],
      ["no assets", { kind: "party" }],
      ["a page", "<html></html>"],
    ])("gives nothing for %s", (_name, data) => {
      expect(readLibraryManifest(data, "party")).toBeUndefined();
    });
  });
});
