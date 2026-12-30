import { Button } from "@gi-org-pl/athena";
import { Link } from "react-router";

import { StartButtonCreateIcon } from "../StartButtonCreateIcon/StartButtonCreateIcon";
import { StartButtonIcon } from "../StartButtonIcon/StartButtonIcon";
import {
  BUTTON_TYPES,
  COMPACT_LABEL_CLASS_NAME,
  LABEL_MOTION_CLASS_NAME,
  PILL_CLASS_NAME,
  PRESS_CLASS_NAME,
  TONE_CLASS_NAMES,
} from "./StartButtonPill.constants";
import type { StartButtonPillViewProps } from "./StartButtonPill.types";

// The long start: an Athena button drawn by a real link, so the address is
// in the HTML - a route of the app, with its view transition - with the start
// word and then the triangle, or the mark of a new quiz. Its name is the
// word. A page may handle its press, and keep it from opening. Compact on a
// phone, the word is there for assistive technology only, and the place
// gives the pill the size of a disc there.
export const StartButtonPill = ({
  tone,
  label,
  isContinue = false,
  isCreate = false,
  isCompactOnPhone = false,
  to,
  viewTransition,
  className = "",
  dataAttributes,
  onClick,
  isStill,
}: StartButtonPillViewProps) => {
  const labelClassName =
    [
      isStill || isCreate ? undefined : LABEL_MOTION_CLASS_NAME,
      isCompactOnPhone ? COMPACT_LABEL_CLASS_NAME : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <Button
      asChild
      type={BUTTON_TYPES[tone]}
      variant="primary"
      className={`${PILL_CLASS_NAME} ${TONE_CLASS_NAMES[tone]} ${isStill ? "" : PRESS_CLASS_NAME} ${className}`}
    >
      <Link
        to={to}
        viewTransition={viewTransition}
        onClick={onClick}
        {...dataAttributes}
      >
        <span className={labelClassName}>{label}</span>
        {isCreate ? (
          <StartButtonCreateIcon tone={tone} isStill={isStill} />
        ) : (
          <StartButtonIcon
            placement="pill"
            tone={tone}
            isStill={isStill}
            isContinue={isContinue}
          />
        )}
      </Link>
    </Button>
  );
};
