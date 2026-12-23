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

// The words of each icon's Polish name and search words, term by term. Split
// once: the terms never change, and the editor asks on every key press.
const ICON_WORDS = ICON_IDS.map((id) => ({
  id,
  terms: ORIENTATION_ICON_TERMS[id].pl.map(toWords),
}));

const isSameWord = (first: string, second: string) => {
  const stem = Math.min(STEM_LENGTH, first.length, second.length);

  return first.slice(0, stem) === second.slice(0, stem);
};

const matchesWord = (terms: string[][], word: string) =>
  terms.some((termWords) =>
    termWords.some((termWord) => isSameWord(word, termWord)),
  );

// The icons that fit an orientation's name, best first. An icon fits a word
// of the name when its Polish name or search words share it; a word few
// icons fit says more than one many do ("Miasto kierowców": the car before
// the bicycle of every city), so each word counts as one over the number of
// icons it fits. Icons whose own name fits come first, then the most
// fitting, then those of a later word - the one that sets the name apart
// ("Miasto kierowców"); the icons of the avatar symbols that fit the name
// (`suggestAvatarSymbols`) follow. No icon twice, at most six; none for a
// name nothing fits.
export const suggestOrientationIcons = (name: string): OrientationIconId[] => {
  const scores = new Map<OrientationIconId, number>();
  const lastWords = new Map<OrientationIconId, number>();
  const named = new Set<OrientationIconId>();

  for (const [index, word] of toWords(name).entries()) {
    const fitting = ICON_WORDS.filter(({ terms }) => matchesWord(terms, word));

    for (const { id, terms } of fitting) {
      scores.set(id, (scores.get(id) ?? 0) + 1 / fitting.length);
      lastWords.set(id, index);
      if (matchesWord(terms.slice(0, 1), word)) named.add(id);
    }
  }

  const byWords = [...scores.keys()].sort(
    (first, second) =>
      Number(named.has(second)) - Number(named.has(first)) ||
      (scores.get(second) ?? 0) - (scores.get(first) ?? 0) ||
      (lastWords.get(second) ?? 0) - (lastWords.get(first) ?? 0),
  );
  const bySymbols = suggestAvatarSymbols(name).flatMap((symbol) =>
    Object.hasOwn(AVATAR_SYMBOL_ICONS, symbol)
      ? [AVATAR_SYMBOL_ICONS[symbol]]
      : [],
  );

  return [...new Set([...byWords, ...bySymbols])].slice(
    0,
    ORIENTATION_ICON_SUGGESTIONS,
  );
};
