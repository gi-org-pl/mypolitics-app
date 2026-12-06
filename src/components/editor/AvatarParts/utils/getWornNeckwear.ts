import { AVATAR_SYMBOL_OUTFITS } from "@/constants/avatar/avatarOutfitDrawings";
import type { AvatarConfig, AvatarSymbolOutfit } from "@/types/avatar";

// The neckwear a symbol puts on the figure of style 01 in place of the
// chosen one (the bow tie, the striped tie), with its colour where the
// symbol fixes it; nothing for any other symbol or style.
export const getWornNeckwear = ({
  style,
  symbol,
  preset,
}: AvatarConfig): AvatarSymbolOutfit["neck"] =>
  style === "01" && Object.hasOwn(AVATAR_SYMBOL_OUTFITS, symbol)
    ? AVATAR_SYMBOL_OUTFITS[symbol][preset]?.neck
    : undefined;
