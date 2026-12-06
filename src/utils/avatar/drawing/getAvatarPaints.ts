import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

// The paints of a figure of style 01, by colour slot: the swatch the avatar
// chose, else the preset's, else none. A swatch with a shade adds it as
// "{slot}Shade" (the shaded skin, the brows of a hair colour).
export const getAvatarPaints = ({ preset, colors }: AvatarConfig) => {
  const paints: Record<string, string> = {};

  for (const [slot, { swatches }] of Object.entries(AVATAR_COLOR_SLOTS)) {
    const chosen = colors[slot];
    const id =
      chosen !== undefined && Object.hasOwn(swatches, chosen)
        ? chosen
        : AVATAR_PRESETS[preset].colors[slot];

    if (id === undefined) continue;
    const { base, shade } = swatches[id];

    paints[slot] = base;
    if (shade !== undefined) paints[`${slot}Shade`] = shade;
  }

  return paints;
};
