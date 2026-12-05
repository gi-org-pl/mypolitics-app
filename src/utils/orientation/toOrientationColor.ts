import {
  ORIENTATION_PALETTE,
  PALETTE_ID_PATTERN,
  WHITE_COLOR_PATTERN,
} from "@/constants/color";
import { getSafeColor } from "@/utils/color/getSafeColor";

// An orientation's colour as the app draws it: a palette id (a whole number,
// as a number or as text) is the palette's colour; a hex colour or another
// CSS colour notation the app accepts is itself. White, an unknown palette id
// and anything else are no colour - the grey of a bar without one.
export const toOrientationColor = (
  color?: string | number | null,
): string | undefined => {
  const written =
    typeof color === "number"
      ? String(color)
      : typeof color === "string"
        ? color.trim()
        : undefined;

  if (written !== undefined && PALETTE_ID_PATTERN.test(written)) {
    return ORIENTATION_PALETTE[Number(written) - 1];
  }
  const safeColor = getSafeColor(written);

  return safeColor && !WHITE_COLOR_PATTERN.test(safeColor)
    ? safeColor
    : undefined;
};
