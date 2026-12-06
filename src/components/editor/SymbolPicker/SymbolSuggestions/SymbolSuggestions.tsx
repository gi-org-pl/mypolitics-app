import { useLingui } from "@lingui/react/macro";

import { SymbolTiles } from "../SymbolTiles/SymbolTiles";
import type { SymbolSuggestionsProps } from "./SymbolSuggestions.types";

// The symbols that fit the orientation's name, under a heading naming it;
// nothing when none fits.
export const SymbolSuggestions = ({
  name,
  symbols,
  value,
  usedSymbols,
  onChoose,
}: SymbolSuggestionsProps) => {
  const { t } = useLingui();

  if (symbols.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={t`Pasujące do nazwy „${name}”`}
      className="flex flex-col gap-2"
    >
      <span className="text-sm leading-4.5 font-bold text-gi-primary/70">
        {t`Pasujące do nazwy „${name}”`}
      </span>
      <SymbolTiles
        symbols={symbols}
        value={value}
        usedSymbols={usedSymbols}
        onChoose={onChoose}
      />
    </div>
  );
};
