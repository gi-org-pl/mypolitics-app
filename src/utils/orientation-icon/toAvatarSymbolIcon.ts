import { AVATAR_SYMBOL_ICONS } from "@/constants/orientation-icon/avatarSymbolIcons";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";

import { isOrientationIconId } from "./isOrientationIconId";

// The icon of the set an avatar's symbol is: an icon's id as it is, a symbol
// of the old avatar system as the icon that stands in for it
// (`AVATAR_SYMBOL_ICONS`) - so avatars stored before #874 are drawn with
// icons too. Anything else gives nothing.
export const toAvatarSymbolIcon = (
  symbol: string | undefined,
): OrientationIconId | undefined => {
  if (symbol === undefined) return undefined;
  if (isOrientationIconId(symbol)) return symbol;

  return Object.hasOwn(AVATAR_SYMBOL_ICONS, symbol)
    ? AVATAR_SYMBOL_ICONS[symbol]
    : undefined;
};
