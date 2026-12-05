import { containsText } from "@/utils/text/containsText";

import type { PickerGroup } from "../OrientationPicker.types";

// The groups to list: only the chosen kind, or all, and in each only the
// orientations whose name contains the search. A group left empty is left
// out.
export const filterGroups = (
  groups: readonly PickerGroup[],
  search: string,
  groupId: string | undefined,
): PickerGroup[] =>
  groups
    .filter((group) => groupId === undefined || group.id === groupId)
    .map((group) => ({
      ...group,
      orientations: group.orientations.filter(({ name }) =>
        containsText(name, search),
      ),
    }))
    .filter((group) => group.orientations.length > 0);
