import type { LibraryAsset } from "@/types/asset-library";

const toParty = (
  idName: string,
  name: string,
  file: string,
  background: string,
): LibraryAsset => ({
  id: `party-${idName}`,
  kind: "party",
  url: `https://assets.mypolitics.pl/assets/library/${file}`,
  name,
  width: 512,
  height: 512,
  background,
  licence: "official",
  source: "https://example.com/",
  refs: {},
});

// Party logos of the asset library as the manifest gives them, with the
// addresses of the live files, for tests and stories.
export const PARTY_ASSETS: readonly LibraryAsset[] = [
  toParty("ko", "Koalicja Obywatelska", "party-ko.1083124a.svg", "#004494"),
  toParty("pis", "Prawo i Sprawiedliwość", "party-pis.40dc337e.svg", "#263778"),
  toParty("razem", "Partia Razem", "party-razem.7c45234e.webp", "#870f57"),
  toParty(
    "nowa-lewica",
    "Nowa Lewica",
    "party-nowa-lewica.dfad743f.webp",
    "#bb0b2e",
  ),
  toParty(
    "polska-2050",
    "Polska 2050",
    "party-polska-2050.d0ac24dc.svg",
    "#fac300",
  ),
];
