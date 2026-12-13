import type {
  OrientationDrawnLook,
  OrientationFormValues,
} from "@/types/editor";
import { withNameSymbol } from "@/utils/avatar/config/withNameSymbol";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

import { PARTY_PLACEHOLDER_ICON } from "../OrientationAvatarSection.constants";

// What the orientation is drawn with as the form stands, as the app draws
// it: the avatar (its symbol the name's best match while none is chosen),
// the icon on the disc of `color` (the name's best match while none is
// chosen), the party logo (a ballot while none is chosen), or what it came
// with - its emoji, or its image read from the app's own image host.
export const toShownLook = (
  values: Pick<
    OrientationFormValues,
    "look" | "avatar" | "icon" | "party" | "own"
  >,
  name: string,
  color: string | undefined,
): OrientationDrawnLook => {
  switch (values.look) {
    case "avatar":
      return {
        avatar: {
          kind: "drawing",
          config: withNameSymbol(values.avatar, name),
        },
      };
    case "icon":
      return {
        imageUrl: toOrientationIconUrl(values.icon || getNameIcon(name), color),
      };
    case "party":
      return {
        imageUrl:
          values.party || toOrientationIconUrl(PARTY_PLACEHOLDER_ICON, color),
      };
    case "own":
      return values.own?.kind === "emoji"
        ? { avatar: { kind: "emoji", emoji: values.own.emoji } }
        : { imageUrl: toOwnImageUrl(values.own?.address) };
  }
};
