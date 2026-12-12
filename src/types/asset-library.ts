import type { ImageKind } from "@/types/common";

// The kinds of the asset library (gi-org-pl/mypolitics-asset-library) the app
// reads. A kind is also the first word of the id of each of its assets. The
// photos of people (`person`) join with one more name here and one more entry
// in `LIBRARY_KINDS`.
export type LibraryKind = "party";

// What the app knows about a kind: how its files are drawn. A party logo is a
// full square tile in the party's colour, a picture even when it is an SVG.
export interface LibraryKindSettings {
  imageKind: ImageKind;
}

// An asset of the library as the app uses it: its file's full address, which
// is what a quiz stores, and the data the manifest gives about it.
export interface LibraryAsset {
  id: string;
  kind: LibraryKind;
  url: string;
  name: string;
  width: number;
  height: number;
  background?: string;
  author?: string;
  licence: string;
  source: string;
  refs: Readonly<Record<string, string>>;
}

export type LibraryAssetsResult =
  | { ok: true; assets: readonly LibraryAsset[] }
  | { ok: false };
