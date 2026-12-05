import type { SymbolTilesProps } from "../SymbolTiles/SymbolTiles.types";

export interface SymbolResultsProps extends SymbolTilesProps {
  search: string; // what was searched for, named when nothing matches
}
