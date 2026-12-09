import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import type { StartButtonProps } from "./StartButton.types";
import { StartButtonPill } from "./StartButtonPill/StartButtonPill";
import { StartButtonRound } from "./StartButtonRound/StartButtonRound";

// The start of a quiz with the movement of myPolitics: the three bars of its
// sign grow out of the play triangle while the button is pointed at with a
// mouse or a trackpad or focused from the keyboard, and slide back into it
// when it is pressed - the sign turns into the start. Under a finger only
// the press plays. Under reduced motion and after the stop-motion button it
// stands still and only changes colour; the prerender gets the still
// version, as everywhere else in the app.
export const StartButton = (props: StartButtonProps) => {
  const isStill = useIsMotionReduced();

  return props.shape === "pill" ? (
    <StartButtonPill {...props} isStill={isStill} />
  ) : (
    <StartButtonRound {...props} isStill={isStill} />
  );
};
