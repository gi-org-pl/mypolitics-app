import type { StartButtonTone } from "../StartButton.types";

export interface StartButtonCreateIconProps {
  tone: StartButtonTone;
  isStill: boolean; // true: the plain sign, nothing moves
}
