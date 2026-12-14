import {
  AVATAR_KIND_IDS,
  AVATAR_REGISTRY,
  AVATAR_STRING_VERSION,
} from "@/constants/avatar/avatarRegistry";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

// An icon of the app's set as the avatar string of kind 4, the way the API
// keeps an orientation drawn with an icon: `1;4;1:<n>`, `n` the icon's number
// in the registry. Nothing for an id the set or the registry does not have.
export const toIconAvatarString = (icon: string): string | undefined => {
  const kindId = AVATAR_KIND_IDS.icon;
  const values = AVATAR_REGISTRY[kindId].keys[1].values ?? [];
  const index = values.indexOf(icon);

  if (!isOrientationIconId(icon) || index < 0) return undefined;

  return [AVATAR_STRING_VERSION, kindId, `1:${index + 1}`].join(";");
};
