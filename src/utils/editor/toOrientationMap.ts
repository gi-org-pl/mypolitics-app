import type { ListedOrientation, OrientationGroup } from "@/types/orientation";

// The orientations of the groups by their id: what a pill being dragged, or
// one in a slot, is drawn from.
export const toOrientationMap = (
  groups: readonly OrientationGroup[],
): ReadonlyMap<string, ListedOrientation> =>
  new Map(
    groups.flatMap(({ orientations }) =>
      orientations.map((orientation) => [orientation.id, orientation] as const),
    ),
  );
