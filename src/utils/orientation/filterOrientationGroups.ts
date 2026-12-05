import type { OrientationGroup } from "@/types/orientation";
import { containsText } from "@/utils/text/containsText";

// The groups to list: only the chosen kind (none: all), and in each only the
// orientations whose name contains the search. A group left empty is left
// out.
export const filterOrientationGroups = (
  groups: readonly OrientationGroup[],
  search: string,
  groupId: string | undefined,
): OrientationGroup[] =>
  groups
    .filter((group) => groupId === undefined || group.id === groupId)
    .map((group) => ({
      ...group,
      orientations: group.orientations.filter(({ name }) =>
        containsText(name, search),
      ),
    }))
    .filter((group) => group.orientations.length > 0);
