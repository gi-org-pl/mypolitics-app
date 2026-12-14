import {
  AVATAR_KIND_IDS,
  AVATAR_REGISTRY,
  AVATAR_STRING_VERSION,
} from "@/constants/avatar/avatarRegistry";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

const ICON_STRING = /^(\d+);(\d+);1:(\d+)$/;

// The icon an avatar string of kind 4 names (`toIconAvatarString`), or
// nothing for any other string, an unknown number or a number that is not an
// icon of the app's set.
export const readIconAvatarString = (
  text?: string,
): OrientationIconId | undefined => {
  const match = ICON_STRING.exec(text?.trim() ?? "");

  if (
    match === null ||
    match[1] !== String(AVATAR_STRING_VERSION) ||
    Number(match[2]) !== AVATAR_KIND_IDS.icon
  ) {
    return undefined;
  }
  const values = AVATAR_REGISTRY[AVATAR_KIND_IDS.icon].keys[1].values ?? [];
  const icon = values[Number(match[3]) - 1];

  return isOrientationIconId(icon) ? icon : undefined;
};
