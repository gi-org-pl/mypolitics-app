import {
  AVATAR_SYMBOL_KEYWORDS,
  AVATAR_SYMBOL_SUGGESTIONS,
} from "@/constants/avatar/avatarSymbolKeywords";
import { toSlug } from "@/utils/text/toSlug";

// The symbols that fit an orientation's name, best first: for each word of
// the name in turn, the symbols of the longest keyword it begins with. No
// symbol twice, at most six; none for a name no keyword fits.
export const suggestAvatarSymbols = (name: string): string[] => {
  const keywords = Object.keys(AVATAR_SYMBOL_KEYWORDS);
  const suggested = new Set<string>();

  for (const word of toSlug(name).split("-")) {
    const keyword = keywords
      .filter((each) => word.startsWith(each))
      .sort((a, b) => b.length - a.length)[0];

    for (const symbol of keyword ? AVATAR_SYMBOL_KEYWORDS[keyword] : []) {
      suggested.add(symbol);
    }
  }

  return [...suggested].slice(0, AVATAR_SYMBOL_SUGGESTIONS);
};
