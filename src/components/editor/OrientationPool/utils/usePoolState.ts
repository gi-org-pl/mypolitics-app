import { useState } from "react";

import type { OrientationGroup } from "@/types/orientation";
import { filterOrientationGroups } from "@/utils/orientation/filterOrientationGroups";

// The pool's search, its collapsed groups, and the groups it shows. While a
// search is typed every group with a match is open, so no match is hidden.
export const usePoolState = (
  groups: readonly OrientationGroup[],
  defaultCollapsedIds: readonly string[],
) => {
  const [search, setSearch] = useState("");
  const [collapsedIds, setCollapsedIds] =
    useState<readonly string[]>(defaultCollapsedIds);
  const isSearching = search.trim() !== "";

  return {
    search,
    setSearch,
    shown: filterOrientationGroups(groups, search, undefined),
    total: groups.reduce(
      (sum, { orientations }) => sum + orientations.length,
      0,
    ),
    isCollapsed: (groupId: string) =>
      !isSearching && collapsedIds.includes(groupId),
    toggle: (groupId: string) =>
      setCollapsedIds((current) =>
        current.includes(groupId)
          ? current.filter((id) => id !== groupId)
          : [...current, groupId],
      ),
  };
};
