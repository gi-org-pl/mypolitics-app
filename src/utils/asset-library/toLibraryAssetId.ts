import { LIBRARY_FILE_PATH, LIBRARY_ORIGIN } from "@/constants/asset-library";

const FILE_NAME = /^([a-z0-9]+(?:-[a-z0-9]+)+)\.[0-9a-f]{8}\.(?:svg|webp)$/;

// The id of the library asset whose file an address leads to, read from the
// file's name (`<id>.<hash>.<ext>`): every version of an asset keeps its id,
// so an address stored in a quiz finds its asset after the file is replaced.
// Undefined for any other address. The query and the fragment are ignored.
export const toLibraryAssetId = (
  address?: string | null,
): string | undefined => {
  if (typeof address !== "string") return undefined;

  let url: URL;

  try {
    url = new URL(address.trim());
  } catch {
    return undefined;
  }

  if (url.origin !== LIBRARY_ORIGIN) return undefined;
  if (!url.pathname.startsWith(LIBRARY_FILE_PATH)) return undefined;

  return FILE_NAME.exec(url.pathname.slice(LIBRARY_FILE_PATH.length))?.[1];
};
