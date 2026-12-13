export interface IconPickerProps {
  name: string; // the orientation's name: the icons that fit it are suggested
  color?: string; // the orientation colour: the disc each icon is drawn on
  value?: string; // the chosen icon
  usedIcons?: readonly string[]; // the icons of the other orientations, marked
  onChange: (icon: string) => void;
}
