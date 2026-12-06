export interface CompassNameFieldProps {
  label: string; // what the name is of: the middle, or an axis and its side
  value: string;
  onChange: (text: string) => void;
}
