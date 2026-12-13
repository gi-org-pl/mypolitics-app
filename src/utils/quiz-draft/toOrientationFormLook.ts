import type { AvatarConfig } from "@/types/avatar";
import type { OrientationLook, OrientationOwnLook } from "@/types/editor";
import type { ConfigPair } from "@/types/quiz-draft";
import { isPartyLogo } from "@/utils/asset-library/isPartyLogo";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";

import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

const valueOf = (config: readonly ConfigPair[], key: string) => {
  const value = config.find((pair) => pair.key === key)?.value;

  return typeof value === "string" ? value.trim() : "";
};

// How the orientation form opens an orientation's look, from its keys - as
// the app draws it. An icon of the set is the icon; a figure or a silhouette
// is the avatar; an emblem, which the editor drew before it offered icons,
// is the icon of its symbol (the name's best match for a symbol never
// chosen); an emoji or an image is its own look; an orientation with none
// of them gets an icon, the best match for its name. An image that is a
// party logo of the asset library is the party look, not its own. The
// avatar is always read, an emblem's as a figure, so choosing the avatar
// starts from it, and so is the party logo behind an icon or an avatar.
export const toOrientationFormLook = (
  config: readonly ConfigPair[],
): {
  look: OrientationLook;
  avatar: AvatarConfig;
  icon: string;
  party: string;
  own?: OrientationOwnLook;
} => {
  const stored = readAvatarConfig(config, "");
  const avatar: AvatarConfig =
    stored.style === "05" ? { ...stored, style: "01" } : stored;
  const icon = valueOf(config, "icon");
  const drawn = readAvatarKeys(config, "");
  const image = valueOf(config, "image");
  const party = isPartyLogo(image) ? image : "";
  const own: OrientationOwnLook | undefined =
    drawn?.kind === "emoji"
      ? { kind: "emoji", emoji: drawn.emoji }
      : image && !party
        ? { kind: "image", address: image }
        : undefined;

  if (drawn?.kind === "drawing") {
    return drawn.config.style === "05"
      ? {
          look: "icon",
          avatar,
          icon: drawn.config.symbol,
          party,
          own,
        }
      : { look: "avatar", avatar, icon: "", party, own };
  }
  if (drawn === undefined && isOrientationIconId(icon)) {
    return { look: "icon", avatar, icon, party, own };
  }
  if (party && drawn === undefined) {
    return { look: "party", avatar, icon: "", party, own };
  }

  return { look: own ? "own" : "icon", avatar, icon: "", party, own };
};
