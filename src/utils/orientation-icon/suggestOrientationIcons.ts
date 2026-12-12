import { AVATAR_SYMBOL_ICONS } from "@/constants/orientation-icon/avatarSymbolIcons";
import { ORIENTATION_ICON_SUGGESTIONS } from "@/constants/orientation-icon/orientationIconGroups";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import { ORIENTATION_ICON_TERMS } from "@/constants/orientation-icon/orientationIconTerms";
import { suggestAvatarSymbols } from "@/utils/avatar/symbols/suggestAvatarSymbols";
import { toSlug } from "@/utils/text/toSlug";

// How long a beginning two words must share to count as one word in
// another form ("liberalny" and "liberalizm"), and how long a word must be
// to be compared at all.
const STEM_LENGTH = 5;
const MIN_WORD_LENGTH = 4;

const ICON_IDS = Object.keys(ORIENTATION_ICON_TERMS) as OrientationIconId[];

const toWords = (text: string) =>
  toSlug(text)
    .split("-")
    .filter((word) => word.length >= MIN_WORD_LENGTH);

const isSameWord = (first: string, second: string) => {
  const stem = Math.min(STEM_LENGTH, first.length, second.length);

  return first.slice(0, stem) === second.slice(0, stem);
};

// The icons that fit an orientation's name, best first: the icons whose
// Polish name shares a word with the name, then those whose Polish search
// words do, then the icons of the avatar symbols that fit it
// (`suggestAvatarSymbols`). No icon twice, at most six; none for a name
// nothing fits.
export const suggestOrientationIcons = (name: string): OrientationIconId[] => {
  const words = toWords(name);
  const matches = (terms: readonly string[]) =>
    terms.some((term) =>
      toWords(term).some((termWord) =>
        words.some((word) => isSameWord(word, termWord)),
      ),
    );
  const byName = ICON_IDS.filter((id) =>
    matches(ORIENTATION_ICON_TERMS[id].pl.slice(0, 1)),
  );
  const byTerms = ICON_IDS.filter((id) =>
    matches(ORIENTATION_ICON_TERMS[id].pl.slice(1)),
  );
  const bySymbols = suggestAvatarSymbols(name).flatMap((symbol) =>
    Object.hasOwn(AVATAR_SYMBOL_ICONS, symbol)
      ? [AVATAR_SYMBOL_ICONS[symbol]]
      : [],
  );

  return [...new Set([...byName, ...byTerms, ...bySymbols])].slice(
    0,
    ORIENTATION_ICON_SUGGESTIONS,
  );
};
