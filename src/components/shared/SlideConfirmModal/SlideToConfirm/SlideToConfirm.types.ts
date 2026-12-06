export interface SlideToConfirmProps {
  onConfirm: () => void;
  label?: string; // "Przesuń, aby usunąć" by default
  icon?: string; // the knob's icon (an SVG asset); the trash by default
  isDisabled?: boolean;
}
