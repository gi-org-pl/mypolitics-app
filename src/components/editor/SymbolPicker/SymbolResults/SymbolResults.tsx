import { useLingui } from "@lingui/react/macro";

import { SymbolTiles } from "../SymbolTiles/SymbolTiles";
import type { SymbolResultsProps } from "./SymbolResults.types";

// The symbols left by the search and the category, or a line saying that
// nothing matches the search.
export const SymbolResults = ({
  search,
  symbols,
  value,
  usedSymbols,
  onChoose,
}: SymbolResultsProps) => {
  const { t } = useLingui();
  const searched = search.trim();

  if (symbols.length === 0) {
    return (
      <p className="text-sm leading-4.5 text-gi-primary/70">
        {t`Żaden symbol nie pasuje do „${searched}”.`}
      </p>
    );
  }

  return (
    <div role="group" aria-label={t`Symbole`}>
      <SymbolTiles
        symbols={symbols}
        value={value}
        usedSymbols={usedSymbols}
        onChoose={onChoose}
      />
    </div>
  );
};
