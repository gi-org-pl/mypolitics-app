import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";

// A symbol of the library on its own, as an image address: its drawing in
// a 14 x 14 box around its 12 x 12 shape. Nothing for an unknown symbol.
export const toAvatarSymbolImage = (symbol: string): string | undefined =>
  Object.hasOwn(AVATAR_SYMBOL_DRAWINGS, symbol)
    ? `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 14 14">${AVATAR_SYMBOL_DRAWINGS[symbol]}</svg>`,
      )}`
    : undefined;
