import type { MessageDescriptor } from "@lingui/core";

import { ORIENTATION_ICON_GROUPS } from "@/constants/orientation-icon/orientationIconGroups";
import { ORIENTATION_ICON_TERMS } from "@/constants/orientation-icon/orientationIconTerms";
import type { OrientationIconGroupId } from "@/types/orientation-icon";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

interface IconGroupRun {
  group: OrientationIconGroupId;
  label: MessageDescriptor;
  icons: string[];
}

// The icons split by their group, in the order they come in: one entry per
// run of icons of one group, with the group's name. An id that is not in the
// set is left out.
export const toIconGroups = (icons: readonly string[]): IconGroupRun[] =>
  icons.filter(isOrientationIconId).reduce<IconGroupRun[]>((runs, icon) => {
    const { group } = ORIENTATION_ICON_TERMS[icon];
    const last = runs.at(-1);

    if (last?.group === group) {
      last.icons.push(icon);

      return runs;
    }

    const label =
      ORIENTATION_ICON_GROUPS.find(({ id }) => id === group)?.label ??
      ORIENTATION_ICON_GROUPS[0].label;

    return [...runs, { group, label, icons: [icon] }];
  }, []);
