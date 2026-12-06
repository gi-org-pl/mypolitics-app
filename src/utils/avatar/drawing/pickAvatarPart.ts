import { AVATAR_PART_SLOTS, NO_PART } from "@/constants/avatar/avatarParts";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPartDrawing } from "@/types/avatar";

// The drawing of a part slot of an avatar, from the slot's table. Nothing
// for a slot of the other preset, or an optional part left out (absent or
// "none"); an unknown id falls back to the preset's part.
export const pickAvatarPart = (
  { preset, parts }: AvatarConfig,
  slot: string,
  drawings: Readonly<Record<string, AvatarPartDrawing>>,
): AvatarPartDrawing | undefined => {
  const { presets, optional } = AVATAR_PART_SLOTS[slot];

  if (!presets.includes(preset)) return undefined;
  const id = parts[slot];

  if (id !== undefined && Object.hasOwn(drawings, id)) return drawings[id];
  if (optional && (id === undefined || id === NO_PART)) return undefined;
  const fallback = AVATAR_PRESETS[preset].parts[slot];

  return fallback === undefined ? undefined : drawings[fallback];
};
