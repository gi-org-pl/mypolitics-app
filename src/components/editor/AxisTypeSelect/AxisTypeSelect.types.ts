export interface AxisTypeSelectProps {
  value: string; // a kind of the axis kind table: "regular", "compass_x", ...
  onChange: (kind: string) => void;
  isDisabled?: boolean;
}
