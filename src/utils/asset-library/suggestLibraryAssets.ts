import type { LibraryAsset } from "@/types/asset-library";
import { toSlug } from "@/utils/text/toSlug";

const MAX_SUGGESTIONS = 6;

// The assets that fit an orientation's name: those whose whole name is in
// it (a name that contains "Polska 2050" fits that party) and those every word
// of whose id is a word of it ("PiS" fits `party-pis`), at most six, in the
// order of the list. None for an empty name.
export const suggestLibraryAssets = (
  assets: readonly LibraryAsset[],
  name: string,
): LibraryAsset[] => {
  const slug = toSlug(name);

  if (slug === "") return [];

  const words = new Set(slug.split("-"));
  const padded = `-${slug}-`;

  return assets
    .filter(({ id, kind, name: assetName }) => {
      const idWords = id.slice(kind.length + 1).split("-");

      return (
        padded.includes(`-${toSlug(assetName)}-`) ||
        idWords.every((word) => words.has(word))
      );
    })
    .slice(0, MAX_SUGGESTIONS);
};
