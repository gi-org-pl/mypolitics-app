import { LIBRARY_ORIGIN } from "@/constants/asset-library";
import {
  libraryAssetSchema,
  libraryManifestSchema,
} from "@/services/asset-library/schemas/libraryManifest";
import type { LibraryAsset, LibraryKind } from "@/types/asset-library";

// The assets of a manifest of the library, each with the full address of its
// file. Undefined when the body is not a manifest of the kind asked for, or
// when it has assets and none can be read. An asset that does not fit the
// schema, or whose id is not of the kind, is left out and the rest are kept.
export const readLibraryManifest = (
  data: unknown,
  kind: LibraryKind,
): LibraryAsset[] | undefined => {
  const manifest = libraryManifestSchema.safeParse(data);

  if (!manifest.success || manifest.data.kind !== kind) return undefined;

  const entries = manifest.data.assets;
  const assets = entries.flatMap((entry) => {
    const asset = libraryAssetSchema.safeParse(entry);

    if (!asset.success || !asset.data.id.startsWith(`${kind}-`)) return [];

    const { file, refs = {}, ...fields } = asset.data;

    return [{ ...fields, kind, refs, url: `${LIBRARY_ORIGIN}/${file}` }];
  });

  return assets.length === 0 && entries.length > 0 ? undefined : assets;
};
