import { CLOTHING_SWATCHES } from "@/constants/avatar/avatarColors";
import {
  AVATAR_BADGE_CENTRE,
  AVATAR_BADGE_GAP,
  AVATAR_BADGE_RADIUS,
  AVATAR_BADGE_SYMBOL_SCALE,
} from "@/constants/avatar/avatarDrawing";

import { drawAvatarSymbol } from "./drawAvatarSymbol";

// The badge of styles 01 and 04: the symbol on a white circle tangent to the
// disc at 45 degrees, with a ring in the disc colour around it, clipped by
// the disc (the clip path `discClipId` of the avatar).
export const drawAvatarBadge = (
  disc: string,
  symbol: string,
  discClipId: string,
) => {
  const centre = AVATAR_BADGE_CENTRE;

  return `<g clip-path="url(#${discClipId})"><circle cx="${centre}" cy="${centre}" r="${AVATAR_BADGE_RADIUS + AVATAR_BADGE_GAP}" fill="${disc}"/><circle cx="${centre}" cy="${centre}" r="${AVATAR_BADGE_RADIUS}" fill="${CLOTHING_SWATCHES.white.base}"/></g>${drawAvatarSymbol(symbol, centre, AVATAR_BADGE_SYMBOL_SCALE)}`;
};
