import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";

import { isOrientationIconId } from "./isOrientationIconId";

// The icons the other orientations of the quiz are drawn with, which the
// icon picker marks: the icon of each orientation that has one and no
// avatar, which would be drawn instead.
export const getUsedOrientationIcons = (
  orientations: readonly OrientationDraft[],
  exceptId: string | undefined,
): OrientationIconId[] => {
  const icons = new Set<OrientationIconId>();

  for (const orientation of orientations) {
    if (orientation.id === exceptId) continue;
    const icon = orientation.config.find(({ key }) => key === "icon")?.value;

    if (
      isOrientationIconId(icon) &&
      readAvatarKeys(orientation.config, "") === undefined
    ) {
      icons.add(icon);
    }
  }

  return [...icons];
};
