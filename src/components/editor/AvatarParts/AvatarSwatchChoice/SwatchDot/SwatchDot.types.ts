export interface SwatchDotProps {
  swatch: string; // the option: its radio's value
  name: string; // its name, passed translated
  base?: string; // the colour; none: the option of no colour of its own
  isChosen: boolean;
}
