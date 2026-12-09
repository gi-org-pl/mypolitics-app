import { AVATAR_SYMBOL_CATEGORIES } from "@/constants/avatar/avatarSymbols";
import { toSlug } from "@/utils/text/toSlug";

// The symbols of a category (all of them for none), in the library's order,
// whose name contains what is searched for - letter case and diacritics
// ignored. `nameOf` gives a symbol's name in the reader's language.
export const findAvatarSymbols = (
  search: string,
  category: string | undefined,
  nameOf: (symbol: string) => string,
): string[] => {
  const wanted = toSlug(search);

  return AVATAR_SYMBOL_CATEGORIES.filter(
    ({ id }) => category === undefined || id === category,
  )
    .flatMap(({ symbols }) => symbols)
    .filter((symbol) => toSlug(nameOf(symbol)).includes(wanted));
};
