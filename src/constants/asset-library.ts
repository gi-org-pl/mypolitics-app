import type { LibraryKind, LibraryKindSettings } from "@/types/asset-library";

// The host of the asset library: a host of the app's own domain, so showing
// its files sends nothing to another company. Each file lives at
// `/assets/library/<id>.<first 8 hex characters of its SHA-256>.<ext>`, never
// changes and is cached for a year; the manifest of each kind is
// `/assets/library/manifest/<kind>.json`, cached for five minutes.
export const LIBRARY_ORIGIN = "https://assets.mypolitics.pl";
export const LIBRARY_FILE_PATH = "/assets/library/";
export const LIBRARY_MANIFEST_PATH = "/assets/library/manifest/";

// How long a manifest read once is used again: its own `max-age`.
export const LIBRARY_MANIFEST_MAX_AGE_MS = 300_000;
export const LIBRARY_TIMEOUT_MS = 10_000;

export const LIBRARY_KINDS: Readonly<Record<LibraryKind, LibraryKindSettings>> =
  {
    party: { imageKind: "picture" },
    person: { imageKind: "picture" },
  };
