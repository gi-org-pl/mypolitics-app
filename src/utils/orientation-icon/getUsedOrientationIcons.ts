import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import { getDraftOrientationIcon } from "./getDraftOrientationIcon";

// The icons the other orientations of the quiz are drawn with, which the
// icon picker marks: the icon each orientation drawn with one shows
// (`getDraftOrientationIcon`, its name read in `lang`), each once.
export const getUsedOrientationIcons = (
  orientations: readonly OrientationDraft[],
  exceptId: string | undefined,
  lang: string,
): OrientationIconId[] => {
  const icons = new Set<OrientationIconId>();

  for (const orientation of orientations) {
    if (orientation.id === exceptId) continue;
    const name = readCopy(orientation.copies, "name", lang, lang) ?? "";
    const icon = getDraftOrientationIcon(orientation.config, name);

    if (icon) icons.add(icon);
  }

  return [...icons];
};
