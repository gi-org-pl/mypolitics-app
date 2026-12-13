import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The symbols - icons of the app's set - the figures of the other
// orientations of the quiz wear in their badge, which the icon picker
// marks: those of orientations drawn as an avatar (an image or an emoji
// shows no symbol), a symbol never chosen read as its name's best match.
export const getUsedAvatarSymbols = (
  orientations: readonly OrientationDraft[],
  exceptId: string | undefined,
  lang: string,
): string[] => {
  const symbols = new Set<string>();

  for (const orientation of orientations) {
    if (orientation.id === exceptId) continue;
    const name = readCopy(orientation.copies, "name", lang, lang) ?? "";
    const avatar = readAvatarKeys(orientation.config, getNameIcon(name));

    if (avatar?.kind === "drawing") symbols.add(avatar.config.symbol);
  }

  return [...symbols];
};
