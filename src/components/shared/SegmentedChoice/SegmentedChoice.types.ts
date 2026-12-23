import type { ReactNode } from "react";

export interface SegmentedChoiceOption {
  id: string;
  label: ReactNode; // what the segment shows: "¼×", "Lewa"
}

export interface SegmentedChoiceProps {
  labelledBy: string; // the id of the visible name of the choice
  options: readonly SegmentedChoiceOption[];
  value?: string; // the chosen option; none: nothing is chosen (a value from outside the options)
  onChange: (id: string) => void;
  isDisabled?: boolean; // shown, but nothing can be chosen
  isBusy?: boolean; // the last choice is being saved: as disabled, but the focus stays on it
  look?: "filled" | "raised"; // the chosen segment in the primary colour, or white over the track
}
