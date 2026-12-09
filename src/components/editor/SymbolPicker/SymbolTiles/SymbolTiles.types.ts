export interface SymbolTilesProps {
  symbols: readonly string[];
  value?: string;
  usedSymbols: readonly string[];
  onChoose: (symbol: string) => void;
}
