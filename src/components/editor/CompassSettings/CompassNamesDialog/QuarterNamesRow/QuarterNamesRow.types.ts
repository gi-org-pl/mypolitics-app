export interface QuarterNamesRowProps {
  heading: string; // the corner, capitalised, as the row's heading
  color: string; // the corner's colour, for its dot
  name: string; // the full name at the level shown
  shortName: string; // its shorter form for a narrow card
  onNameChange: (text: string) => void;
  onShortNameChange: (text: string) => void;
  onFocus: () => void; // a name of the corner took the focus
}
