import type { Orientation } from "@/types/orientation";

export interface QuizOrientationDetailsProps {
  orientation?: Orientation; // the one that is open, if any
  onClose: () => void;
}
