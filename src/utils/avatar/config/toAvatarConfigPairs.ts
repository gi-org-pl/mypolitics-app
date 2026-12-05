import { AVATAR_PART_SLOTS, NO_PART } from "@/constants/avatar/avatarParts";
import type { AvatarConfig } from "@/types/avatar";
import type { ConfigPair } from "@/types/quiz-draft";

// The keys an avatar is stored as on its orientation: avatar.style,
// avatar.symbol, avatar.preset, one avatar.part.* and avatar.color.* per
// slot it uses, and "none" for an optional part of its preset it leaves
// out - so the preset's part does not come back on reading.
export const toAvatarConfigPairs = ({
  style,
  symbol,
  preset,
  parts,
  colors,
}: AvatarConfig): ConfigPair[] => [
  { key: "avatar.style", value: style },
  { key: "avatar.symbol", value: symbol },
  { key: "avatar.preset", value: preset },
  ...Object.entries(parts).map(([slot, value]) => ({
    key: `avatar.part.${slot}`,
    value,
  })),
  ...Object.entries(colors).map(([slot, value]) => ({
    key: `avatar.color.${slot}`,
    value,
  })),
  ...Object.entries(AVATAR_PART_SLOTS)
    .filter(
      ([slot, { optional, presets }]) =>
        optional && presets.includes(preset) && !Object.hasOwn(parts, slot),
    )
    .map(([slot]) => ({ key: `avatar.part.${slot}`, value: NO_PART })),
];
