import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { ConfigPair } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";

import { getNameIcon } from "./getNameIcon";
import { isOrientationIconId } from "./isOrientationIconId";

const IMAGE_KEYS = new Set(["image", "image.m", "image.f"]);

// The icon of the set an orientation of a draft is drawn with, from its keys
// (`config`) and its name: the icon it stores, or - when it stores no look at
// all, no avatar, no icon and no image - the best match for its name, as the
// orientation form shows it until the author chooses. Nothing when an avatar
// or an image of its own draws it.
export const getDraftOrientationIcon = (
  config: readonly ConfigPair[],
  name: string,
): OrientationIconId | undefined => {
  if (readAvatarKeys(config, "") !== undefined) return undefined;

  const stored = config.find(({ key }) => key === "icon")?.value;

  if (typeof stored === "string" && isOrientationIconId(stored.trim())) {
    return stored.trim() as OrientationIconId;
  }

  const hasImage = config.some(
    ({ key, value }) =>
      IMAGE_KEYS.has(key) && typeof value === "string" && value.trim() !== "",
  );

  return hasImage ? undefined : getNameIcon(name);
};
