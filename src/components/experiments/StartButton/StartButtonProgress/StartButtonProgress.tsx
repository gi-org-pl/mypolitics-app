import type { StartButtonMotionProps } from "../StartButton.types";
import { StartButtonPlayIcon } from "../StartButtonPlayIcon/StartButtonPlayIcon";
import { ICON_CLASS_NAME } from "./StartButtonProgress.constants";
import { StartButtonProgressRing } from "./StartButtonProgressRing/StartButtonProgressRing";
import { StartButtonProgressStrip } from "./StartButtonProgressStrip/StartButtonProgressStrip";

// The "progress" concept: six segments in the quiz colours that fill one
// after another, like answered questions, while the button is pointed at or
// focused - a ring around the round button, a thin bar under the word of the
// pill - and the triangle steps forward. The colours are the same on both
// surfaces. Still, it is the plain triangle.
export const StartButtonProgress = ({
  shape,
  isStill,
}: StartButtonMotionProps) => {
  if (isStill) return <StartButtonPlayIcon />;

  return (
    <>
      {shape === "round" ? (
        <StartButtonProgressRing />
      ) : (
        <StartButtonProgressStrip />
      )}
      <StartButtonPlayIcon className={ICON_CLASS_NAME} />
    </>
  );
};
