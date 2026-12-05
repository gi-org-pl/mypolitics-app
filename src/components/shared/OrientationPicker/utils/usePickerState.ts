import { useState } from "react";

import type { OrientationGroup } from "@/types/orientation";
import { filterOrientationGroups } from "@/utils/orientation/filterOrientationGroups";

// The search, the kind filter and the ticked orientations of a picker.
export const usePickerState = (
  groups: readonly OrientationGroup[],
  selectedIds: readonly string[],
) => {
  const [search, setSearch] = useState("");
  const [groupId, setGroupId] = useState<string>();
  const [ticked, setTicked] = useState<readonly string[]>(selectedIds);

  return {
    search,
    setSearch,
    groupId,
    setGroupId,
    ticked,
    toggle: (id: string) =>
      setTicked((current) =>
        current.includes(id)
          ? current.filter((each) => each !== id)
          : [...current, id],
      ),
    shown: filterOrientationGroups(groups, search, groupId),
  };
};
