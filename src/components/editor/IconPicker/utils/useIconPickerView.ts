import { useLingui } from "@lingui/react/macro";
import { useMemo, useState } from "react";

import { ORIENTATION_ICON_GROUPS } from "@/constants/orientation-icon/orientationIconGroups";
import type { OrientationIconGroupId } from "@/types/orientation-icon";
import { findOrientationIcons } from "@/utils/orientation-icon/findOrientationIcons";
import { suggestOrientationIcons } from "@/utils/orientation-icon/suggestOrientationIcons";
import { isBlank } from "@/utils/text/isBlank";

// What the icon picker shows: the search (empty at first), the group (all
// at first), the icons they leave, and the icons that fit the name - shown
// while nothing is searched for. The suggestions follow the name; the
// chosen icon is the caller's and does not change with it.
export const useIconPickerView = (name: string) => {
  const { i18n } = useLingui();
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState<string>();
  const suggested = useMemo(() => suggestOrientationIcons(name), [name]);
  const shown = useMemo(
    () =>
      findOrientationIcons(
        search,
        group as OrientationIconGroupId | undefined,
        i18n.locale,
      ),
    [search, group, i18n.locale],
  );

  return {
    search,
    setSearch,
    group,
    setGroup,
    groups: ORIENTATION_ICON_GROUPS.map(({ id, label }) => ({
      id,
      label: i18n._(label),
    })),
    shown,
    suggested: isBlank(search) ? suggested : [],
  };
};
