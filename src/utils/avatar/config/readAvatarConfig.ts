import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PART_SLOTS, NO_PART } from "@/constants/avatar/avatarParts";
import {
  AVATAR_PRESETS,
  DEFAULT_AVATAR_PRESET,
} from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPreset, AvatarStyle } from "@/types/avatar";
import type { ConfigPair } from "@/types/quiz-draft";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

const STYLES: readonly AvatarStyle[] = ["01", "04", "05"];
const DEFAULT_STYLE: AvatarStyle = "05";

const valueOf = (config: readonly ConfigPair[], key: string) => {
  const value = config.find((pair) => pair.key === key)?.value;

  return typeof value === "string" ? value : undefined;
};

// The avatar an orientation's keys describe. Every value is checked against
// its table: an unknown style, preset, symbol, part or colour falls back -
// the style to 05, the preset to m, the symbol to `fallbackSymbol`, a part
// or a colour to the preset's - and the rest is read as it is. The symbol is
// an icon of the app's set: a symbol of the old avatar system is read as the
// icon that stands in for it (`toAvatarSymbolIcon`). An optional part stored
// as "none" is left out.
export const readAvatarConfig = (
  config: readonly ConfigPair[],
  fallbackSymbol: string,
): AvatarConfig => {
  const style = valueOf(config, "avatar.style");
  const preset = valueOf(config, "avatar.preset");
  const symbol = valueOf(config, "avatar.symbol");
  const chosenPreset: AvatarPreset =
    preset === "m" || preset === "f" ? preset : DEFAULT_AVATAR_PRESET;
  const base = AVATAR_PRESETS[chosenPreset];
  const parts: Record<string, string> = {};
  const colors: Record<string, string> = {};

  for (const [slot, { presets, options, optional }] of Object.entries(
    AVATAR_PART_SLOTS,
  )) {
    if (!presets.includes(chosenPreset)) continue;
    const stored = valueOf(config, `avatar.part.${slot}`);

    if (optional && stored === NO_PART) continue;
    const part =
      stored !== undefined && options.includes(stored)
        ? stored
        : base.parts[slot];

    if (part !== undefined) parts[slot] = part;
  }

  for (const [slot, { swatches }] of Object.entries(AVATAR_COLOR_SLOTS)) {
    const stored = valueOf(config, `avatar.color.${slot}`);
    const color =
      stored !== undefined && Object.hasOwn(swatches, stored)
        ? stored
        : base.colors[slot];

    if (color !== undefined) colors[slot] = color;
  }

  return {
    style: STYLES.find((each) => each === style) ?? DEFAULT_STYLE,
    symbol:
      toAvatarSymbolIcon(symbol) ??
      toAvatarSymbolIcon(fallbackSymbol) ??
      fallbackSymbol,
    preset: chosenPreset,
    parts,
    colors,
  };
};
