import type { StartButtonMotionProps } from "../StartButton.types";
import { StartButtonPlayIcon } from "../StartButtonPlayIcon/StartButtonPlayIcon";
import {
  AXIS_CLASS_NAMES,
  DISC_CLASS_NAMES,
  DOT_CLASS_NAMES,
  ICON_CLASS_NAME,
  PILL_DISC_TONE_CLASS_NAMES,
  WEDGE_CLASS_NAMES,
} from "./StartButtonCompass.constants";
import { getCompassDiscTone } from "./utils/getCompassDiscTone";

// The "compass" concept: a disc with the play triangle in which, while the
// button is pointed at or focused, the axes of a compass grow, a quadrant
// sweeps round like a needle and the taker's dot lands in it - the quiz
// finds a place for you. In the round button the disc is the button; the
// pill ends with one. Still, the disc holds the triangle alone.
export const StartButtonCompass = ({
  shape,
  surface,
  isStill,
}: StartButtonMotionProps) => {
  const tone = getCompassDiscTone(shape, surface);
  const discClassName =
    shape === "pill"
      ? `${DISC_CLASS_NAMES.pill} ${PILL_DISC_TONE_CLASS_NAMES[tone]}`
      : DISC_CLASS_NAMES.round;

  return (
    <span aria-hidden="true" data-concept="compass" className={discClassName}>
      {!isStill && (
        <>
          <span className={WEDGE_CLASS_NAMES[tone]} />
          {AXIS_CLASS_NAMES.map((className) => (
            <span key={className} className={className} />
          ))}
          <span className={DOT_CLASS_NAMES[tone]} />
        </>
      )}
      <StartButtonPlayIcon className={isStill ? undefined : ICON_CLASS_NAME} />
    </span>
  );
};
