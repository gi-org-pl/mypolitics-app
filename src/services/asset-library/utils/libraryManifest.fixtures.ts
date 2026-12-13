// A manifest of the party kind as the library publishes it: two assets, one
// with every field the app reads, one with only the required ones.
export const PARTY_MANIFEST = {
  kind: "party",
  assets: [
    {
      id: "party-ko",
      file: "assets/library/party-ko.1a2b3c4d.svg",
      mime: "image/svg+xml",
      width: 588,
      height: 588,
      bytes: 2048,
      name: "Koalicja Obywatelska",
      source: "https://commons.wikimedia.org/wiki/File:KO.svg",
      author: "Koalicja Obywatelska",
      licence: "official",
      refs: { wikidata: "Q20004779" },
      background: "#004494",
      added: "2026-12-12",
    },
    {
      id: "party-razem",
      file: "assets/library/party-razem.5e6f7a8b.webp",
      mime: "image/webp",
      width: 512,
      height: 512,
      bytes: 9000,
      name: "Partia Razem",
      source: "https://partiarazem.pl/",
      licence: "official",
      added: "2026-12-12",
    },
  ],
};
