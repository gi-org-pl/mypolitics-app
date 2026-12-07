import type {
  StartButtonConcept,
  StartButtonSurface,
} from "@/components/experiments/StartButton/StartButton.types";

export interface StartButtonBoardPanelProps {
  concept: StartButtonConcept;
  surface: StartButtonSurface;
  isMotionReduced: boolean;
}
