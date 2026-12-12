import type { OwnIcon } from "@/types/orientation-icon";

import { FONT_AWESOME_ICONS } from "./orientationIconsFontAwesome";
import { OWN_ICONS } from "./orientationIconsOwn";

// The icon set of orientations: an orientation whose image is the id of one
// of these is drawn with it, white on its colour, as the identity quiz draws
// the icons of its ideologies (#250). The ids of Font Awesome start with
// "fa-" and are its names, as the old site wrote them; the app's own start
// with "mp-". An icon is one more entry in either file.
export const ORIENTATION_ICONS: Readonly<Record<OrientationIconId, OwnIcon>> = {
  ...Object.fromEntries(
    Object.entries(FONT_AWESOME_ICONS).map(([id, { width, path }]) => [
      id,
      { width, body: `<path d="${path}"/>` },
    ]),
  ),
  ...OWN_ICONS,
} as Record<OrientationIconId, OwnIcon>;

export type OrientationIconId =
  | keyof typeof FONT_AWESOME_ICONS
  | keyof typeof OWN_ICONS;

// The height of the glyph an icon is drawn as, in CSS pixels: the height of
// the icons of the identity quiz, so that both sit alike on every disc.
export const ORIENTATION_ICON_HEIGHT = 19;

// The height of the grid both kinds of icon are drawn on.
export const ORIENTATION_ICON_GRID = 512;
