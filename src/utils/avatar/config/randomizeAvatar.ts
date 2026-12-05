import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PART_SLOTS } from "@/constants/avatar/avatarParts";
import type { AvatarConfig } from "@/types/avatar";

const pick = <Item>(items: readonly Item[], random: () => number): Item =>
  items[Math.min(Math.floor(random() * items.length), items.length - 1)];

// The random look: random parts and colours of the preset, in every slot
// whatever the style draws, so a change of style keeps the same figure. A slot
// the style does not draw is ignored when the avatar is drawn. The style, the
// preset and the symbol stay; an optional part may come out absent.
export const randomizeAvatar = (
  config: AvatarConfig,
  random: () => number = Math.random,
): AvatarConfig => {
  const parts: Record<string, string> = {};
  const colors: Record<string, string> = {};

  for (const [slot, { presets, options, optional }] of Object.entries(
    AVATAR_PART_SLOTS,
  )) {
    if (!presets.includes(config.preset)) continue;
    const part = pick(optional ? [...options, undefined] : options, random);

    if (part !== undefined) parts[slot] = part;
  }

  for (const [slot, { swatches }] of Object.entries(AVATAR_COLOR_SLOTS)) {
    colors[slot] = pick(Object.keys(swatches), random);
  }

  return { ...config, parts, colors };
};
