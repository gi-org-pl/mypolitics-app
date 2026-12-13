import {
  ORIENTATION_ICONS,
  type OrientationIconId,
} from "@/constants/orientation-icon/orientationIcons";

// Whether a value is the id of an icon of the set.
export const isOrientationIconId = (
  value: unknown,
): value is OrientationIconId =>
  typeof value === "string" && Object.hasOwn(ORIENTATION_ICONS, value);
