import { useState } from "react";

import type { PickerGroup } from "../OrientationPicker.types";
import { filterGroups } from "./filterGroups";

// The search, the kind filter and the ticked orientations of a picker.
export const usePickerState = (
  groups: readonly PickerGroup[],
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
    shown: filterGroups(groups, search, groupId),
  };
};
