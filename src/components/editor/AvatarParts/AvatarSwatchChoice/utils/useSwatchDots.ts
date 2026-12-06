import { useLingui } from "@lingui/react/macro";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import {
  AVATAR_SLOT_LABELS,
  AVATAR_SWATCH_LABELS,
  DEFAULT_SWATCH,
  DEFAULT_SWATCH_LABEL,
} from "../../AvatarParts.constants";

// What a colour row shows: its translated name, the chosen swatch (the
// avatar's, else the preset's, else no colour of its own) and a named dot per
// swatch, led by "no colour of its own" when the preset does not set the
// colour.
export const useSwatchDots = (slot: string, config: AvatarConfig) => {
  const { i18n } = useLingui();
  const presetColor = AVATAR_PRESETS[config.preset].colors[slot];

  return {
    name: i18n._(AVATAR_SLOT_LABELS[`color.${slot}`]),
    chosen: config.colors[slot] ?? presetColor ?? DEFAULT_SWATCH,
    dots: [
      ...(presetColor === undefined
        ? [{ swatch: DEFAULT_SWATCH, name: i18n._(DEFAULT_SWATCH_LABEL) }]
        : []),
      ...Object.entries(AVATAR_COLOR_SLOTS[slot].swatches).map(
        ([swatch, { base }]) => ({
          swatch,
          base,
          name: i18n._(AVATAR_SWATCH_LABELS[swatch]),
        }),
      ),
    ],
  };
};
