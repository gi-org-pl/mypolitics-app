import type { ReactNode } from "react";

export interface SlideConfirmModalProps {
  isOpen: boolean;
  title: ReactNode; // what is done, asked as a question
  description?: ReactNode; // the place's own words: what goes with it, what stays, counts
  children?: ReactNode; // between the words and the track, e.g. the field for a reason
  slideLabel?: string; // the track's words and the slider's name; "Przesuń, aby usunąć" by default
  icon?: string; // the knob's icon (an SVG asset); the trash by default
  isDisabled?: boolean; // the knob stays put: nothing to send yet, or the request runs
  onConfirm: () => void; // the knob reached the end
  onCancel: () => void;
}
