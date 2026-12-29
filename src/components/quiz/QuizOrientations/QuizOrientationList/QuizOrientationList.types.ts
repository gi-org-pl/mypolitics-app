import type { Orientation } from "@/types/orientation";

export interface QuizOrientationListProps {
  orientations: readonly Orientation[];
  onOpen: (orientation: Orientation) => void;
}
