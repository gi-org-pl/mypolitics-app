import { useLingui } from "@lingui/react/macro";

import { SearchField } from "@/components/results/SearchField/SearchField";
import { FilterChips } from "@/components/shared/FilterChips/FilterChips";

import type { SymbolPickerProps } from "./SymbolPicker.types";
import { SymbolResults } from "./SymbolResults/SymbolResults";
import { SymbolSuggestions } from "./SymbolSuggestions/SymbolSuggestions";
import { useSymbolPickerView } from "./utils/useSymbolPickerView";

// The symbol of an orientation's avatar: a search, "Wszystkie" and the four
// categories, the symbols that fit the orientation's name on top, then the
// 60 symbols narrowed by the search and the category. A symbol another
// orientation has is marked.
export const SymbolPicker = ({
  name,
  value,
  usedSymbols = [],
  onChange,
}: SymbolPickerProps) => {
  const { t } = useLingui();
  const view = useSymbolPickerView(name);

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <SearchField
        label={t`Szukaj symbolu`}
        value={view.search}
        onChange={view.setSearch}
      />
      <FilterChips
        label={t`Kategoria symbolu`}
        chips={view.categories}
        value={view.category}
        onChange={view.setCategory}
      />
      <SymbolSuggestions
        name={name}
        symbols={view.suggested}
        value={value}
        usedSymbols={usedSymbols}
        onChoose={onChange}
      />
      <SymbolResults
        search={view.search}
        symbols={view.shown}
        value={value}
        usedSymbols={usedSymbols}
        onChoose={onChange}
      />
    </div>
  );
};
