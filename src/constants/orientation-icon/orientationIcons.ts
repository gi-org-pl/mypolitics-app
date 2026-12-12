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

// The share of a disc an icon's own shape covers, along its longer side, so
// that it keeps the same proportion on a disc of every size - the share the
// identity quiz's icons have on the 32 px disc of a list.
export const ORIENTATION_ICON_FILL = 0.56;

// The size the icon's image has before a place fits it to its disc: as large
// as the largest disc, so that fitting only ever makes it smaller.
export const ORIENTATION_ICON_SIZE = 160;
