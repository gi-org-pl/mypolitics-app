import { ORIENTATION_PALETTE, PALETTE_ID_PATTERN } from "@/constants/color";
import { toLongHex } from "@/utils/color/toLongHex";

// A colour as the API takes it, `#RRGGBB`: a palette id is the palette's
// colour, a hex colour of 3 or 6 digits is itself. Anything else - another
// notation, a hex with an alpha, an unknown id - has no form the API takes.
export const toApiColor = (color: unknown): string | undefined => {
  const written =
    typeof color === "number"
      ? String(color)
      : typeof color === "string"
        ? color.trim()
        : undefined;
  const hex =
    written !== undefined && PALETTE_ID_PATTERN.test(written)
      ? ORIENTATION_PALETTE[Number(written) - 1]
      : toLongHex(written);

  return hex?.toUpperCase();
};
