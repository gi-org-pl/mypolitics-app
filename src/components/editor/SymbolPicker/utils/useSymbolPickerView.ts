import { useLingui } from "@lingui/react/macro";
import { useMemo, useState } from "react";

import {
  AVATAR_SYMBOL_CATEGORIES,
  AVATAR_SYMBOL_NAMES,
} from "@/constants/avatar/avatarSymbols";
import { findAvatarSymbols } from "@/utils/avatar/symbols/findAvatarSymbols";
import { suggestAvatarSymbols } from "@/utils/avatar/symbols/suggestAvatarSymbols";
import { isBlank } from "@/utils/text/isBlank";

// What the picker shows: the search (empty at first), the category (all at
// first), the symbols they leave, and the symbols that fit the name - shown
// while nothing is searched for. The suggestions follow the name; the
// chosen symbol is the caller's and does not change with it.
export const useSymbolPickerView = (name: string) => {
  const { i18n } = useLingui();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>();
  const nameOf = (symbol: string) => i18n._(AVATAR_SYMBOL_NAMES[symbol]);
  const suggested = useMemo(() => suggestAvatarSymbols(name), [name]);

  return {
    search,
    setSearch,
    category,
    setCategory,
    categories: AVATAR_SYMBOL_CATEGORIES.map(({ id, label }) => ({
      id,
      label: i18n._(label),
    })),
    shown: findAvatarSymbols(search, category, nameOf),
    suggested: isBlank(search) ? suggested : [],
  };
};
