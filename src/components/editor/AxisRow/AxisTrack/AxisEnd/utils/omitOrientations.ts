import type { OrientationGroup } from "@/types/orientation";

// The picker's groups without the given orientations - those at the other
// end of the axis - and without a group left empty by that.
export const omitOrientations = (
  groups: readonly OrientationGroup[],
  ids: readonly string[],
): OrientationGroup[] =>
  groups
    .map((group) => ({
      ...group,
      orientations: group.orientations.filter(({ id }) => !ids.includes(id)),
    }))
    .filter((group) => group.orientations.length > 0);
