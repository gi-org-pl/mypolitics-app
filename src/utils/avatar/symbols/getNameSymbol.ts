import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";

import { suggestAvatarSymbols } from "./suggestAvatarSymbols";

// The symbol of an avatar whose symbol was never chosen: the best match for
// the orientation's name, else the first symbol of the first category.
export const getNameSymbol = (name: string): string =>
  suggestAvatarSymbols(name)[0] ?? AVATAR_DEFAULT_SYMBOL;
