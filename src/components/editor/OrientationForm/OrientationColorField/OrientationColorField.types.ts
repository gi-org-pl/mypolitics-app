export interface OrientationColorFieldProps {
  labelId: string; // the field's label, which names the button with the colour
  value: string | number; // a palette id, or the colour an import came with
  isPhone?: boolean; // the choice is a sheet from the bottom instead of a popover
  onChange: (paletteId: number) => void;
}
