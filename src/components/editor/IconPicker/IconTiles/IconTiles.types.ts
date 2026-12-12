export interface IconTilesProps {
  icons: readonly string[];
  color?: string; // the orientation colour: the disc each icon is drawn on
  value?: string; // the chosen icon
  usedIcons: readonly string[]; // the icons of the other orientations, faded
  onChoose: (icon: string) => void;
}
