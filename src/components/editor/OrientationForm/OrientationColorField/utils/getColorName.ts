import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { ORIENTATION_PALETTE_NAMES } from "@/constants/color";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { toPaletteId } from "@/utils/orientation/toPaletteId";

// The name of an orientation's colour as its field shows it: the palette's
// name, "Własny kolor" for a colour an import brought from outside the
// palette, "Brak koloru" when it has none the app can draw.
export const getColorName = (color: string | number): MessageDescriptor => {
  const paletteId = toPaletteId(color);

  if (paletteId !== undefined) {
    return ORIENTATION_PALETTE_NAMES[paletteId - 1];
  }

  return toOrientationColor(color) ? msg`Własny kolor` : msg`Brak koloru`;
};
