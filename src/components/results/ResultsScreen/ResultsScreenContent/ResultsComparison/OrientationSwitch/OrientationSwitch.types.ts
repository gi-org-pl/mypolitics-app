import type { OrientationChoice } from "@/types/comparison";

// The orientation compared now and the closest others of its type.
export interface SwitchChoices {
  current: OrientationChoice;
  others: OrientationChoice[];
}

export interface OrientationSwitchProps {
  choices: OrientationChoice[]; // every offered orientation, with what a comparison would give
  currentId: string; // the orientation compared now
  onSwitch: (orientationId: string) => void;
  onShowAll: () => void; // back to the picker
}
