import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PART_SLOTS, NO_PART } from "@/constants/avatar/avatarParts";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { AVATAR_NO_PART_VALUE } from "@/constants/avatar/avatarRegistry";
import type { AvatarConfig, AvatarRegistryKey } from "@/types/avatar";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

// The number a key of the avatar string takes for this avatar, or nothing
// when the key is left out: a part or colour the avatar's style or preset
// does not draw, a value equal to its default (the first look and preset,
// the preset's part or colour), or a value the registry does not know. The
// symbol is always written - its default depends on the orientation's name -
// as the icon of the app's set it is, an old symbol as the icon that stands
// in for it (`toAvatarSymbolIcon`).
export const getAvatarStringValue = (
  config: AvatarConfig,
  { field, values = [] }: AvatarRegistryKey,
): number | undefined => {
  const [group, slot] = field.split(".");
  const preset = AVATAR_PRESETS[config.preset];
  let value: string | undefined;
  let fallback: string | undefined;

  if (field === "style" || field === "preset") {
    value = config[field];
    fallback = values[0];
  } else if (field === "symbol") {
    value = toAvatarSymbolIcon(config.symbol) ?? config.symbol;
  } else if (group === "part" && Object.hasOwn(AVATAR_PART_SLOTS, slot)) {
    const { styles, presets, optional } = AVATAR_PART_SLOTS[slot];

    if (!styles.includes(config.style) || !presets.includes(config.preset)) {
      return undefined;
    }
    value = config.parts[slot] ?? NO_PART;
    fallback = preset.parts[slot] ?? NO_PART;
    if (value === NO_PART && value !== fallback) {
      return optional ? AVATAR_NO_PART_VALUE : undefined;
    }
  } else if (group === "color" && Object.hasOwn(AVATAR_COLOR_SLOTS, slot)) {
    if (!AVATAR_COLOR_SLOTS[slot].styles.includes(config.style)) {
      return undefined;
    }
    value = config.colors[slot];
    fallback = preset.colors[slot];
  }

  if (value === undefined || value === fallback) return undefined;
  const index = values.indexOf(value);

  return index === -1 ? undefined : index + 1;
};
