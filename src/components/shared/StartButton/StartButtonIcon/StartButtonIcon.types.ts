import type { StartButtonTone } from "../StartButton.types";

// Where the icon sits: after the word of a pill, in the middle of a 48 px
// disc, or in the middle of a 40 px disc, where it is drawn at 14 px.
export type StartButtonIconPlacement = "pill" | "disc" | "smallDisc";

export interface StartButtonIconProps {
  placement: StartButtonIconPlacement;
  tone: StartButtonTone;
  isStill: boolean; // true: the plain icon, nothing moves
  isContinue?: boolean; // true: the continue icon in the place of the triangle
}
