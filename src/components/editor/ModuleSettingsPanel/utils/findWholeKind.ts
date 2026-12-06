import type { OrientationGroup } from "@/types/orientation";

// The kind whose orientations a module shows, when it shows every
// orientation of one kind and no other - in any order. None when it shows
// none, or a pick of its own.
export const findWholeKind = (
  groups: readonly OrientationGroup[],
  ids: readonly string[],
): string | undefined => {
  const picked = new Set(ids);

  return groups.find(
    ({ orientations }) =>
      orientations.length === picked.size &&
      orientations.every(({ id }) => picked.has(id)),
  )?.id;
};
