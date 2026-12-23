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

  describe("given a manifest with no asset it can read", () => {
    it("gives nothing, so that it counts as a failed read", () => {
      const [ko] = PARTY_MANIFEST.assets;

      expect(
        readLibraryManifest(
          { kind: "party", assets: [{ ...ko, name: "" }] },
          "party",
        ),
      ).toBeUndefined();
    });
  });

  describe("given an empty manifest of the kind", () => {
    it("gives no assets", () => {
      expect(
        readLibraryManifest({ kind: "party", assets: [] }, "party"),
      ).toEqual([]);
    });
  });

  describe("given a manifest of photos of people", () => {
    it("gives each photo as an asset of that kind", () => {
      expect(
        readLibraryManifest(
          {
            kind: "person",
            assets: [
              {
                id: "person-adam-dziedzic",
                file: "assets/library/person-adam-dziedzic.d87e5e4d.webp",
                mime: "image/webp",
                width: 256,
                height: 256,
                bytes: 9146,
                name: "Adam Dziedzic",
                source:
                  "https://commons.wikimedia.org/wiki/File:Adam_Dziedzic.png",
                author: "Gov.pl",
                licence: "CC-BY-3.0-PL",
                refs: { sejm: "10/74", wikidata: "Q123120896" },
                added: "2026-12-12",
              },
            ],
          },
          "person",
        ),
      ).toMatchObject([
        {
          id: "person-adam-dziedzic",
          kind: "person",
          url: "https://assets.mypolitics.pl/assets/library/person-adam-dziedzic.d87e5e4d.webp",
          refs: { sejm: "10/74" },
        },
      ]);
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
