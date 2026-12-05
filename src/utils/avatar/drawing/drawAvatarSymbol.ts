import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";
import { AVATAR_SYMBOL_CATEGORIES } from "@/constants/avatar/avatarSymbols";

// The default symbol of the spec: the first of the first category.
const FALLBACK_SYMBOL = AVATAR_SYMBOL_CATEGORIES[0].symbols[0];

// A symbol of the library placed at a point of the avatar, scaled from its
// 12 x 12 box. An unknown symbol is drawn as the default one.
export const drawAvatarSymbol = (
  symbol: string,
  centre: number,
  scale: number,
) =>
  `<g transform="translate(${centre} ${centre}) scale(${scale})">${
    AVATAR_SYMBOL_DRAWINGS[
      Object.hasOwn(AVATAR_SYMBOL_DRAWINGS, symbol) ? symbol : FALLBACK_SYMBOL
    ]
  }</g>`;
