import type { LibraryAsset } from "@/types/asset-library";

import { toLibraryAssetId } from "./toLibraryAssetId";

// The asset an address stored in a quiz stands for, found by the id in the
// file's name, so an older file of the asset finds it too.
export const findLibraryAsset = (
  assets: readonly LibraryAsset[],
  address?: string | null,
): LibraryAsset | undefined => {
  const id = toLibraryAssetId(address);

  return id === undefined ? undefined : assets.find((asset) => asset.id === id);
};
