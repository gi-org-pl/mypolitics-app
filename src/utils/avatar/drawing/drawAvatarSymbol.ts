import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";
import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";

// A symbol of the library placed at a point of the avatar, scaled from its
// 12 x 12 box. An unknown symbol is drawn as the default one.
export const drawAvatarSymbol = (
  symbol: string,
  centre: number,
  scale: number,
) =>
  `<g transform="translate(${centre} ${centre}) scale(${scale})">${
    AVATAR_SYMBOL_DRAWINGS[
      Object.hasOwn(AVATAR_SYMBOL_DRAWINGS, symbol)
        ? symbol
        : AVATAR_DEFAULT_SYMBOL
    ]
  }</g>`;
