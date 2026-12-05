export interface SymbolPickerProps {
  name: string; // the orientation's name: the symbols that fit it are suggested
  value?: string; // the chosen symbol
  usedSymbols?: readonly string[]; // the symbols of the other orientations, marked
  onChange: (symbol: string) => void;
}
