export interface OrientationIconChoiceProps {
  name: string; // the orientation's name: the icons that fit it are suggested
  icon: string; // the chosen icon; empty: the best match for the name
  color?: string; // the orientation colour: the disc of each icon
  usedIcons: readonly string[]; // the icons of the other orientations, marked
  onChange: (icon: string) => void;
}
