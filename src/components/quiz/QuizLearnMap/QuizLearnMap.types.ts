import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";

export interface QuizLearnMapProps {
  quadrants: CompassMapQuadrants; // the colours of the quiz's compass
  centreLabel: string; // the module's name of the middle of the map
  isPlaying?: boolean; // given: plays (or waits) regardless of the screen; absent: plays once half of it is on screen
}

export interface QuizLearnMapAnswerShape {
  color: string;
  widthClassName: string;
}
