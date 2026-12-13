import { AVATAR_VIEW_BOX } from "@/constants/avatar/avatarDrawing";
import { ORIENTATION_ICON_FILL } from "@/constants/orientation-icon/orientationIcons";
import type { AvatarConfig } from "@/types/avatar";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

// Style 05, the emblem: the symbol's icon on the disc in the orientation
// colour, exactly as the app draws an orientation's icon (white, black on a
// light colour, covering `ORIENTATION_ICON_FILL` of the disc). No figure.
// The editor no longer offers it; emblems stored before are drawn this way.
export const drawAvatarStyle05 = ({ symbol }: AvatarConfig, disc: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${AVATAR_VIEW_BOX}"><circle cx="16" cy="16" r="16" fill="${disc}"/>${drawAvatarSymbol(symbol, 16, 32 * ORIENTATION_ICON_FILL, disc)}</svg>`;
