import type { LibraryAssetsResult, LibraryKind } from "@/types/asset-library";

import { createLibraryAssetsLoader } from "./createLibraryAssetsLoader";
import { getLibraryHttpClient } from "./getLibraryHttpClient";

let load: ((kind: LibraryKind) => Promise<LibraryAssetsResult>) | undefined;

// The assets of a kind of the library, with the cache of
// `createLibraryAssetsLoader` shared by the whole app. Never rejects.
export const getLibraryAssets = (
  kind: LibraryKind,
): Promise<LibraryAssetsResult> => {
  load ??= createLibraryAssetsLoader(getLibraryHttpClient());

  return load(kind);
};
