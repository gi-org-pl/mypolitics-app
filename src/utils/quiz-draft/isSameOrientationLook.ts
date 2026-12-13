import type { OrientationFormValues } from "@/types/editor";
import type { ConfigPair } from "@/types/quiz-draft";
import { isSameAvatar } from "@/utils/avatar/config/isSameAvatar";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

type Look = Pick<
  OrientationFormValues,
  "look" | "avatar" | "icon" | "party" | "name"
>;

// Whether the look the orientation form chose is what the orientation is
// drawn with already, so nothing needs writing: the same look and, for the
// avatar, the same drawing. An icon is the same only when the orientation
// stores that very icon - an emblem opened as an icon, or an icon following
// the name, is not stored yet - and a party logo only when it stores that
// very address as its image. `config` is the orientation's keys.
export const isSameOrientationLook = (
  values: Look,
  before: Look,
  config: readonly ConfigPair[],
): boolean => {
  if (values.look !== before.look) return false;

  switch (values.look) {
    case "avatar":
      return isSameAvatar(values.avatar, before.avatar);
    case "icon":
      return (
        config.find(({ key }) => key === "icon")?.value ===
        (values.icon || getNameIcon(values.name))
      );
    case "party":
      return config.find(({ key }) => key === "image")?.value === values.party;
    case "own":
      return true;
  }
};
