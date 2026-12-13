import type { ImageKind } from "@/types/common";

// The kinds of the asset library (gi-org-pl/mypolitics-asset-library) the app
// reads: party logos and photos of people. A kind is also the first word of
// the id of each of its assets. Another kind joins with one more name here
// and one more entry in `LIBRARY_KINDS`.
export type LibraryKind = "party" | "person";

// What the app knows about a kind: how its files are drawn. A party logo is a
// full square tile in the party's colour, a picture even when it is an SVG;
// a photo of a person is a square picture without its background.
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

// The assets of a kind as a view sees them while they are read: loading at
// first, then ready with them or failed.
export type LibraryAssetsState =
  | { status: "loading" }
  | { status: "ready"; assets: readonly LibraryAsset[] }
  | { status: "failed" };
