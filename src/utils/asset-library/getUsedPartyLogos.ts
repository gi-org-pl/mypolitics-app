import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { getDraftOrientationIcon } from "@/utils/orientation-icon/getDraftOrientationIcon";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";

import { isPartyLogo } from "./isPartyLogo";
import { toLibraryAssetId } from "./toLibraryAssetId";

// The party logos the other orientations of the quiz are drawn with, which
// the party picker marks: the id of each logo, each once. A logo kept behind
// an avatar or an icon does not count.
export const getUsedPartyLogos = (
  orientations: readonly OrientationDraft[],
  exceptId: string | undefined,
): string[] => {
  const ids = new Set<string>();

  for (const { id, config } of orientations) {
    if (id === exceptId) continue;
    if (readAvatarKeys(config, "") !== undefined) continue;
    if (getDraftOrientationIcon(config, "") !== undefined) continue;

    const image = readSetting<string>(config, "image", "string");
    const logoId = isPartyLogo(image) ? toLibraryAssetId(image) : undefined;

    if (logoId) ids.add(logoId);
  }

  return [...ids];
};
