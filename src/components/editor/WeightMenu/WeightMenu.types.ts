export interface WeightMenuProps {
  value: number; // the answer's weight: a preset, or any positive number from an import
  onChange: (value: number) => void;
}
