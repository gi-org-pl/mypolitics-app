import { START_BUTTON_ROUND_SIZE_CLASS_NAMES } from "@/constants/start-button";
import { StartButtonIcon } from "../StartButtonIcon/StartButtonIcon";
import {
  PRESS_CLASS_NAME,
  ROUND_CLASS_NAME,
  STILL_CLASS_NAME,
  TONE_CLASS_NAMES,
} from "./StartButtonRound.constants";
import type { StartButtonRoundViewProps } from "./StartButtonRound.types";

// The round start of a quiz card. The whole card is the link, so the disc is
// decoration: no second control, nothing for assistive technology. It moves
// with the card, which is the group of its movement.
export const StartButtonRound = ({
  tone,
  size = "md",
  isContinue = false,
  title,
  className = "",
  isStill,
}: StartButtonRoundViewProps) => (
  <span
    aria-hidden="true"
    title={title}
    className={`${ROUND_CLASS_NAME} ${START_BUTTON_ROUND_SIZE_CLASS_NAMES[size]} ${TONE_CLASS_NAMES[tone]} ${isStill ? STILL_CLASS_NAME : PRESS_CLASS_NAME} ${className}`}
  >
    <StartButtonIcon
      placement={size === "sm" ? "smallDisc" : "disc"}
      tone={tone}
      isStill={isStill}
      isContinue={isContinue}
    />
  </span>
);
