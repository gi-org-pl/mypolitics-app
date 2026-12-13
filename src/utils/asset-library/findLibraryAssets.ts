import type { LibraryAsset } from "@/types/asset-library";
import { toSlug } from "@/utils/text/toSlug";

// The words of an asset's id after its kind: `party-nowa-lewica` is
// "nowa-lewica", the short name the library gives it.
const toIdName = ({ id, kind }: LibraryAsset) => id.slice(kind.length + 1);

// The assets whose name or id contains what is searched for, letter case
// and diacritics ignored, so "pis" finds the party `party-pis` by its id.
// An asset whose id is exactly what is searched for comes first, then the
// rest by name.
export const findLibraryAssets = (
  assets: readonly LibraryAsset[],
  search: string,
  lang: string,
): LibraryAsset[] => {
  const wanted = toSlug(search);
  const byName = [...assets].sort((first, second) =>
    first.name.localeCompare(second.name, lang),
  );

  if (wanted === "") return byName;

  const found = byName.filter(
    (asset) =>
      toSlug(asset.name).includes(wanted) || toIdName(asset).includes(wanted),
  );

  return [
    ...found.filter((asset) => toIdName(asset) === wanted),
    ...found.filter((asset) => toIdName(asset) !== wanted),
  ];
};
