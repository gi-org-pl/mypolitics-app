import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import { ORIENTATION_ICON_TERMS } from "@/constants/orientation-icon/orientationIconTerms";

// The name of an icon of the set in the reader's language: English for
// English, Polish for any other.
export const getOrientationIconName = (
  id: OrientationIconId,
  lang: string,
): string =>
  (lang === "en"
    ? ORIENTATION_ICON_TERMS[id].en
    : ORIENTATION_ICON_TERMS[id].pl)[0];
