import { LIBRARY_KINDS } from "@/constants/asset-library";
import type { LibraryKind } from "@/types/asset-library";

import { toLibraryAssetId } from "./toLibraryAssetId";

// The kind of the library asset an address leads to - the first word of its
// id - when the app knows that kind; undefined for any other address.
export const toLibraryKind = (
  address?: string | null,
): LibraryKind | undefined => {
  const [kind] = toLibraryAssetId(address)?.split("-") ?? [];

  return kind !== undefined && Object.hasOwn(LIBRARY_KINDS, kind)
    ? (kind as LibraryKind)
    : undefined;
};
