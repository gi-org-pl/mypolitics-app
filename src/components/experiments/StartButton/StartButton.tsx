import { Trans, useLingui } from "@lingui/react/macro";

import {
  BUTTON_CLASS_NAME,
  CONCEPT_COMPONENTS,
  LABEL_CLASS_NAMES,
  PILL_END_CLASS_NAMES,
  PRESS_CLASS_NAME,
  SHAPE_CLASS_NAMES,
  SURFACE_CLASS_NAMES,
} from "./StartButton.constants";
import type { StartButtonProps } from "./StartButton.types";
import { useIsStartButtonStill } from "./utils/useIsStartButtonStill";

// EXPERIMENT - not used by any page. A start of a quiz with a movement of
// its own, in one of three concepts, round or long, for the owner to pick
// from in Storybook. The movement plays while the button is pointed at (on
// devices with a pointer that can hover), focused from the keyboard or
// pressed, and never by itself. Under reduced motion and after the
// stop-motion button it stands still and only changes colour. The round
// button has no visible word, so it is named for assistive technology.
export const StartButton = ({
  concept,
  shape,
  surface = "light",
  isMotionReduced = false,
  onClick,
}: StartButtonProps) => {
  const { t } = useLingui();
  const isStill = useIsStartButtonStill(isMotionReduced);
  const Motion = CONCEPT_COMPONENTS[concept];
  const shapeClassName =
    shape === "pill"
      ? `${SHAPE_CLASS_NAMES.pill} ${PILL_END_CLASS_NAMES[concept]}`
      : SHAPE_CLASS_NAMES.round;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={shape === "round" ? t`Rozpocznij quiz` : undefined}
      data-still={isStill || undefined}
      className={`${BUTTON_CLASS_NAME} ${shapeClassName} ${SURFACE_CLASS_NAMES[surface]} ${isStill ? "" : PRESS_CLASS_NAME}`}
    >
      {shape === "pill" && (
        <span className={isStill ? "relative" : LABEL_CLASS_NAMES[concept]}>
          <Trans>Rozpocznij</Trans>
        </span>
      )}
      <Motion shape={shape} surface={surface} isStill={isStill} />
    </button>
  );
};
