import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";

import { suggestOrientationIcons } from "./suggestOrientationIcons";

// The icon of an orientation whose author chose none: the best match for its
// name, else the star.
export const DEFAULT_ORIENTATION_ICON: OrientationIconId = "fa-star";

export const getNameIcon = (name: string): OrientationIconId =>
  suggestOrientationIcons(name)[0] ?? DEFAULT_ORIENTATION_ICON;
