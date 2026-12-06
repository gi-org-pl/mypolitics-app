import type { Orientation } from "@/types/orientation";

export interface QuizLearnIdentityProps {
  orientation: Orientation; // the identity the pieces become
  palette: readonly string[]; // the quiz's colours, for the pieces
  isPlaying?: boolean; // given: plays (or waits) regardless of the screen; absent: plays once half of it is on screen
}

// A piece before it joins the others: where it stands from the middle, its
// size, its rounding and its turn.
export interface QuizLearnIdentityPieceShape {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  rotation: number;
}
