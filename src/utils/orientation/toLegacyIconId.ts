import { OWN_IMAGE_ORIGIN } from "@/constants/image";
import { LEGACY_ORIENTATION_ICONS } from "@/constants/orientation-icon/legacyOrientationIcons";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";
import { toWebAddress } from "@/utils/url/toWebAddress";

// The icon of the set an address of the old site's image store stands for
// (`LEGACY_ORIENTATION_ICONS`): found by its object key, whichever address of
// the store it is written with. Any other address gives nothing.
export const toLegacyIconId = (
  address?: string,
): OrientationIconId | undefined => {
  const ownUrl = toOwnImageUrl(toWebAddress(address));
  const prefix = `${OWN_IMAGE_ORIGIN}/`;

  if (ownUrl === undefined || !ownUrl.startsWith(prefix)) return undefined;

  const key = ownUrl.slice(prefix.length);

  return Object.hasOwn(LEGACY_ORIENTATION_ICONS, key)
    ? LEGACY_ORIENTATION_ICONS[key]
    : undefined;
};
