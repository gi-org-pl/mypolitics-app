import type { StartButtonConcept } from "@/components/experiments/StartButton/StartButton.types";

export interface StartButtonBoardRowProps {
  concept: StartButtonConcept;
  name: string;
  description: string;
  isMotionReduced: boolean;
}
