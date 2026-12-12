import { Button } from "@gi-org-pl/athena";
import { Link } from "react-router";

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
// in the HTML - a route of the app, with its view transition, or a page
// outside it - with the start word and then the triangle. Its name is the
// word. A page may handle its press, and keep it from opening. Compact on a
// phone, the word is there for assistive technology only, and the place
// gives the pill the size of a disc there.
export const StartButtonPill = ({
  tone,
  label,
  isContinue = false,
  isCompactOnPhone = false,
  to,
  isExternal = false,
  viewTransition,
  className = "",
  dataAttributes,
  onClick,
  isStill,
}: StartButtonPillViewProps) => {
  const labelClassName =
    [
      isStill ? undefined : LABEL_MOTION_CLASS_NAME,
      isCompactOnPhone ? COMPACT_LABEL_CLASS_NAME : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const content = (
    <>
      <span className={labelClassName}>{label}</span>
      <StartButtonIcon
        placement="pill"
        tone={tone}
        isStill={isStill}
        isContinue={isContinue}
      />
    </>
  );

  return (
    <Button
      asChild
      type={BUTTON_TYPES[tone]}
      variant="primary"
      className={`${PILL_CLASS_NAME} ${TONE_CLASS_NAMES[tone]} ${isStill ? "" : PRESS_CLASS_NAME} ${className}`}
    >
      {isExternal ? (
        <a href={to} onClick={onClick} {...dataAttributes}>
          {content}
        </a>
      ) : (
        <Link
          to={to}
          viewTransition={viewTransition}
          onClick={onClick}
          {...dataAttributes}
        >
          {content}
        </Link>
      )}
    </Button>
  );
};
