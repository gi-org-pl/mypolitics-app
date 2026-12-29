import type { Orientation } from "@/types/orientation";

export interface QuizOrientationCardProps {
  orientation: Orientation;
  onOpen?: () => void; // opens what there is to read about it. None: the card is not a control
}
