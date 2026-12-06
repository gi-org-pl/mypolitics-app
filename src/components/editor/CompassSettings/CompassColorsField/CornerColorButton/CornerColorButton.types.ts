export interface CornerColorButtonProps {
  name: string; // the corner, in lower case, as the label under the button
  color: string; // the colour the corner is painted in now
  isPhone?: boolean; // the palette is a sheet from the bottom instead of a popover
  onPick: (color: string) => void; // a colour of the palette, as #RRGGBB
}
