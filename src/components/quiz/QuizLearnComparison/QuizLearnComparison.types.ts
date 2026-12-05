import type { Orientation } from "@/types/orientation";

export interface QuizLearnComparisonProps {
  people: readonly Orientation[]; // the three people on the axes: the taker first
  friend: Orientation; // the friend of the agreement row
  isPlaying?: boolean; // given: plays (or waits) regardless of the screen; absent: plays once half of it is on screen
}
