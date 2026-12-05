import { useLingui } from "@lingui/react/macro";

import { SearchField } from "@/components/results/SearchField/SearchField";
import { FilterChips } from "@/components/shared/FilterChips/FilterChips";

import type { SymbolPickerProps } from "./SymbolPicker.types";
import { SymbolTiles } from "./SymbolTiles/SymbolTiles";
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
  const searched = view.search.trim();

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
      {view.suggested.length > 0 && (
        <div
          role="group"
          aria-label={t`Pasujące do nazwy „${name}”`}
          className="flex flex-col gap-2"
        >
          <span className="text-sm leading-4.5 font-bold text-gi-primary/70">
            {t`Pasujące do nazwy „${name}”`}
          </span>
          <SymbolTiles
            symbols={view.suggested}
            value={value}
            usedSymbols={usedSymbols}
            onChoose={onChange}
          />
        </div>
      )}
      {view.shown.length > 0 ? (
        <div role="group" aria-label={t`Symbole`}>
          <SymbolTiles
            symbols={view.shown}
            value={value}
            usedSymbols={usedSymbols}
            onChoose={onChange}
          />
        </div>
      ) : (
        <p className="text-sm leading-4.5 text-gi-primary/70">
          {t`Żaden symbol nie pasuje do „${searched}”.`}
        </p>
      )}
    </div>
  );
};
