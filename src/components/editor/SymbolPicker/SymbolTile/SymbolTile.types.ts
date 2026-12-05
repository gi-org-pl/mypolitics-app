export interface SymbolTileProps {
  symbol: string;
  label: string; // the symbol's name, as the tile is read out
  isChosen: boolean;
  isUsed: boolean; // another orientation has it: the tile is faded and says so
  onChoose: (symbol: string) => void;
}
