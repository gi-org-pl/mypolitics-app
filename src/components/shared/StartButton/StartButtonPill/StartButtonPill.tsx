import { Button } from "@gi-org-pl/athena";
import { Link } from "react-router";

import { StartButtonIcon } from "../StartButtonIcon/StartButtonIcon";
import {
  BUTTON_TYPES,
  LABEL_MOTION_CLASS_NAME,
  PILL_CLASS_NAME,
  PRESS_CLASS_NAME,
  TONE_CLASS_NAMES,
} from "./StartButtonPill.constants";
import type { StartButtonPillViewProps } from "./StartButtonPill.types";

// The long start: an Athena button drawn by a real link, so the address is
// in the HTML - a route of the app, with its view transition, or a page
// outside it - with the start word and then the triangle. Its name is the
// word.
export const StartButtonPill = ({
  tone,
  label,
  isContinue = false,
  to,
  isExternal = false,
  viewTransition,
  className = "",
  dataAttributes,
  isStill,
}: StartButtonPillViewProps) => {
  const content = (
    <>
      <span className={isStill ? undefined : LABEL_MOTION_CLASS_NAME}>
        {label}
      </span>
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
        <a href={to} {...dataAttributes}>
          {content}
        </a>
      ) : (
        <Link to={to} viewTransition={viewTransition} {...dataAttributes}>
          {content}
        </Link>
      )}
    </Button>
  );
};
