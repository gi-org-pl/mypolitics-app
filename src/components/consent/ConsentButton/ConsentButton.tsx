import {
  CONSENT_BUTTON_CLASS_NAME,
  CONSENT_BUTTON_TONE_CLASS_NAMES,
} from "./ConsentButton.constants";
import type { ConsentButtonProps } from "./ConsentButton.types";

// A button of the cookie dialog, as the legacy app drew it.
export const ConsentButton = ({
  tone,
  onClick,
  children,
}: ConsentButtonProps) => (
  <button
    type="button"
    className={`${CONSENT_BUTTON_CLASS_NAME} ${CONSENT_BUTTON_TONE_CLASS_NAMES[tone]}`}
    onClick={onClick}
  >
    {children}
  </button>
);
