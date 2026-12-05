import {
  QUIZ_BACKGROUND_EXCLUDED_COLORS,
  QUIZ_BACKGROUND_FALLBACK_PALETTE,
} from "@/constants/quiz-background";
import { toLongHex } from "@/utils/color/toLongHex";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

// The palette of a quiz's background: the colours of its orientations, in the
// quiz's order, each once, as upper-case 6-digit hex, without white, black
// and colours that are not hex. A quiz with none gets the brand's family,
// rotated by the hash of its slug.
export const getQuizPalette = (
  slug: string,
  colors: readonly (string | undefined)[],
): string[] => {
  const palette: string[] = [];

  for (const color of colors) {
    const hex = toLongHex(color)?.toUpperCase();

    if (
      hex !== undefined &&
      !QUIZ_BACKGROUND_EXCLUDED_COLORS.includes(hex) &&
      !palette.includes(hex)
    ) {
      palette.push(hex);
    }
  }

  if (palette.length > 0) return palette;

  const shift = getFnv1aHash(slug) % QUIZ_BACKGROUND_FALLBACK_PALETTE.length;

  return [
    ...QUIZ_BACKGROUND_FALLBACK_PALETTE.slice(shift),
    ...QUIZ_BACKGROUND_FALLBACK_PALETTE.slice(0, shift),
  ];
};
