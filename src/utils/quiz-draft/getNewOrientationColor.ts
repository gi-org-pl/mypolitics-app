import { ORIENTATION_COLOR_ORDER } from "@/constants/color";
import type { OrientationDraft } from "@/types/quiz-draft";
import { toPaletteId } from "@/utils/orientation/toPaletteId";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

// The colour a new orientation starts with: the first palette colour, in
// the order of `ORIENTATION_COLOR_ORDER`, that no orientation of the quiz has
// yet. When every one is taken, the order starts again.
export const getNewOrientationColor = (
  orientations: readonly OrientationDraft[],
): number => {
  const used = new Set(
    orientations.map(({ config }) => {
      const color = readConfig("orientation", config, "color");

      return toPaletteId(
        typeof color === "number" || typeof color === "string"
          ? color
          : undefined,
      );
    }),
  );

  return (
    ORIENTATION_COLOR_ORDER.find((id) => !used.has(id)) ??
    ORIENTATION_COLOR_ORDER[
      orientations.length % ORIENTATION_COLOR_ORDER.length
    ]
  );
};
