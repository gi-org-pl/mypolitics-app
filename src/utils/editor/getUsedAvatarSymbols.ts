import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { getNameSymbol } from "@/utils/avatar/symbols/getNameSymbol";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The symbols the other orientations of the quiz are drawn with, which the
// symbol picker marks: those of orientations drawn as an avatar (an image or
// an emoji shows no symbol), a symbol never chosen read as its name's best
// match.
export const getUsedAvatarSymbols = (
  orientations: readonly OrientationDraft[],
  exceptId: string | undefined,
  lang: string,
): string[] => {
  const symbols = new Set<string>();

  for (const orientation of orientations) {
    if (orientation.id === exceptId) continue;
    const name = readCopy(orientation.copies, "name", lang, lang) ?? "";
    const avatar = readAvatarKeys(orientation.config, getNameSymbol(name));

    if (avatar?.kind === "drawing") symbols.add(avatar.config.symbol);
  }

  return [...symbols];
};
