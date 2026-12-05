import { useLingui } from "@lingui/react/macro";

import { AVATAR_SYMBOL_NAMES } from "@/constants/avatar/avatarSymbols";

import { SymbolTile } from "../SymbolTile/SymbolTile";
import type { SymbolTilesProps } from "./SymbolTiles.types";

// A row of symbol tiles that wraps, 8 px apart.
export const SymbolTiles = ({
  symbols,
  value,
  usedSymbols,
  onChoose,
}: SymbolTilesProps) => {
  const { i18n } = useLingui();

  return (
    <div className="flex flex-wrap gap-2">
      {symbols.map((symbol) => (
        <SymbolTile
          key={symbol}
          symbol={symbol}
          label={i18n._(AVATAR_SYMBOL_NAMES[symbol])}
          isChosen={symbol === value}
          isUsed={usedSymbols.includes(symbol)}
          onChoose={onChoose}
        />
      ))}
    </div>
  );
};
