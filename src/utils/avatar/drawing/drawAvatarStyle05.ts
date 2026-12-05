import { CLOTHING_SWATCHES } from "@/constants/avatar/avatarColors";
import {
  AVATAR_EMBLEM_SYMBOL_SCALE,
  AVATAR_EMBLEM_TINT,
  AVATAR_VIEW_BOX,
} from "@/constants/avatar/avatarDrawing";
import type { AvatarConfig } from "@/types/avatar";
import { mixColors } from "@/utils/color/mixColors";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

// Style 05, the emblem: the whole disc in a light tint of the orientation
// colour, the symbol large in the middle. No figure.
export const drawAvatarStyle05 = ({ symbol }: AvatarConfig, disc: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${AVATAR_VIEW_BOX}"><circle cx="16" cy="16" r="16" fill="${mixColors(disc, CLOTHING_SWATCHES.white.base, AVATAR_EMBLEM_TINT)}"/>${drawAvatarSymbol(symbol, 16, AVATAR_EMBLEM_SYMBOL_SCALE)}</svg>`;
