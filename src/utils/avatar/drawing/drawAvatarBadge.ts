import { CLOTHING_SWATCHES } from "@/constants/avatar/avatarColors";
import {
  AVATAR_BADGE_CENTRE,
  AVATAR_BADGE_GAP,
  AVATAR_BADGE_RADIUS,
} from "@/constants/avatar/avatarDrawing";
import { ORIENTATION_ICON_FILL } from "@/constants/orientation-icon/orientationIcons";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

// The badge of styles 01 and 04: the symbol - an icon of the app's set -
// drawn as the app draws an orientation's icon, white (black on a light
// colour) on a circle in the disc colour, tangent to the disc at 45 degrees,
// with a white ring around it that sets it off the figure, clipped by the
// disc (the clip path `discClipId` of the avatar).
export const drawAvatarBadge = (
  disc: string,
  symbol: string,
  discClipId: string,
) => {
  const centre = AVATAR_BADGE_CENTRE;

  return `<g clip-path="url(#${discClipId})"><circle cx="${centre}" cy="${centre}" r="${AVATAR_BADGE_RADIUS + AVATAR_BADGE_GAP}" fill="${CLOTHING_SWATCHES.white.base}"/><circle cx="${centre}" cy="${centre}" r="${AVATAR_BADGE_RADIUS}" fill="${disc}"/></g>${drawAvatarSymbol(symbol, centre, AVATAR_BADGE_RADIUS * 2 * ORIENTATION_ICON_FILL, disc)}`;
};
