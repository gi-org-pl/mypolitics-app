import type { StartButtonPillProps } from "../StartButton.types";

export type StartButtonPillViewProps = StartButtonPillProps & {
  isStill: boolean; // true: nothing moves, only the colour changes
};
